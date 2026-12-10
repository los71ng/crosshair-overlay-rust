//! Дашборд «Crosshair Rust» на eframe/egui.
//!
//! Это **UI-каркас**: левый рельс с иконками, верхняя панель и
//! центральная область с вкладками.
//!
//! Логика сохранения в файл намеренно не подключена — сброс работает как
//! демонстрация. Библиотека прицелов живёт в памяти: пресеты можно создавать,
//! редактировать и удалять до закрытия окна. Импорт по коду отсутствует.
//! Кнопка Share кодирует текущие настройки прицела в ссылку и копирует её
//! в буфер обмена (при ошибке показывает ссылку в модальном окне).
//!
//! Единственное живое действие — красный переключатель On/Off: он
//! показывает/скрывает оверлей, чтобы каркас можно было проверить в деле.

use crate::crosshair::{self, CrossCfg, Crosshair, DotCfg, RingCfg};
use anyhow::Context;
use crossbeam_channel::Sender;
use eframe::egui;
use std::sync::{Arc, Mutex};
use std::time::Duration;
use windows::Win32::System::SystemInformation::GetLocalTime;

// ---------------------------------------------------------------------------
// Размеры панелей
// ---------------------------------------------------------------------------

const RAIL_WIDE: f32 = 72.0;
const RAIL_NARROW: f32 = 60.0;
const TOP_HEIGHT: f32 = 64.0;
/// Минимальная ширина карточки библиотеки (аналог `minmax(280px, 1fr)`).
const CARD_MIN_WIDTH: f32 = 280.0;

/// Адрес веб-версии, на который ведут ссылки Share.
///
/// По умолчанию — локальный сервер из инструкции по запуску.
/// После публикации на Netlify замените строку на адрес сайта,
/// например `https://crosshair-overlay.netlify.app`.
const SHARE_ORIGIN: &str = "http://127.0.0.1:5173";

/// Ограничивает значение диапазоном (аналог CSS `clamp()`).
fn clamp_value(value: f32, min: f32, max: f32) -> f32 {
    value.max(min).min(max)
}

/// Ширина левого рельса: уже на узких окнах.
fn rail_width(ctx: &egui::Context) -> f32 {
    if ctx.screen_rect().width() < 680.0 {
        RAIL_NARROW
    } else {
        RAIL_WIDE
    }
}

/// Горизонтальные отступы центральной области: 12 px на узких окнах, 22 px на широких.
fn content_padding(ctx: &egui::Context) -> f32 {
    clamp_value(ctx.screen_rect().width() * 0.02, 12.0, 22.0)
}

/// Узкая раскладка: шапка переносится в две строки.
fn narrow_layout(ctx: &egui::Context) -> bool {
    ctx.screen_rect().width() < 720.0
}

// ---------------------------------------------------------------------------
// Палитра в духе Discord/Steam
// ---------------------------------------------------------------------------

const BG: egui::Color32 = egui::Color32::from_rgb(26, 26, 26);
const RAIL_BG: egui::Color32 = egui::Color32::from_rgb(18, 18, 18);
const TOP_BG: egui::Color32 = egui::Color32::from_rgb(31, 31, 31);
const CARD_BG: egui::Color32 = egui::Color32::from_rgb(42, 42, 42);
const CARD_HOVER: egui::Color32 = egui::Color32::from_rgb(54, 54, 54);
const PREVIEW_BG: egui::Color32 = egui::Color32::from_rgb(31, 31, 31);
const BORDER: egui::Color32 = egui::Color32::from_rgb(58, 58, 58);
const TEXT: egui::Color32 = egui::Color32::from_rgb(242, 243, 245);
const MUTED: egui::Color32 = egui::Color32::from_rgb(154, 160, 166);
const MUTED_DIM: egui::Color32 = egui::Color32::from_rgb(110, 116, 124);
const ACCENT: egui::Color32 = egui::Color32::from_rgb(0, 255, 127);
const ACCENT_DIM: egui::Color32 = egui::Color32::from_rgb(0, 64, 36);
const DANGER: egui::Color32 = egui::Color32::from_rgb(237, 66, 69);
const BLURPLE: egui::Color32 = egui::Color32::from_rgb(88, 101, 242);

// ---------------------------------------------------------------------------
// Глобальное состояние библиотеки
// ---------------------------------------------------------------------------

/// Тип прицела, который сохраняется в библиотеке.
#[derive(Clone, Copy, PartialEq, Eq)]
enum PresetKind {
    Cross,
    Dot,
    Ring,
}

impl PresetKind {
    fn label(self) -> &'static str {
        match self {
            Self::Cross => "Крест",
            Self::Dot => "Точка",
            Self::Ring => "Круг",
        }
    }

    /// Код типа в формате веб-версии (`cross` / `dot` / `ring`).
    fn code(self) -> &'static str {
        match self {
            Self::Cross => "cross",
            Self::Dot => "dot",
            Self::Ring => "ring",
        }
    }
}

/// Один сохранённый пресет.
#[derive(Clone)]
struct SavedCrosshair {
    name: String,
    created: String,
    kind: PresetKind,
    thickness: f32,
    gap: f32,
    length: f32,
    color: egui::Color32,
    /// Непрозрачность 0..=255, как у `Crosshair::opacity`.
    opacity: u8,
}

/// Настройки для ссылки Share.
///
/// Поля и их имена совпадают с интерфейсом `Settings` веб-версии
/// (`share.ts`), чтобы `SharedCrosshair` мог их декодировать.
#[derive(serde::Serialize)]
struct SharePayload {
    name: String,
    created: String,
    kind: &'static str,
    thickness: f32,
    gap: f32,
    length: f32,
    color: [u8; 4],
    opacity: u8,
}

/// Глобальный стейт библиотеки (аналог React Context).
#[derive(Default)]
struct LibraryState {
    saved_crosshairs: Vec<SavedCrosshair>,
}

impl LibraryState {
    /// Пара демо-пресетов, чтобы библиотека не была пустой при первом запуске.
    fn seeded() -> Self {
        Self {
            saved_crosshairs: vec![
                SavedCrosshair {
                    name: "Neon Fang".to_owned(),
                    created: "05.12.2026".to_owned(),
                    kind: PresetKind::Cross,
                    thickness: 2.0,
                    gap: 6.0,
                    length: 42.0,
                    color: ACCENT,
                    opacity: 255,
                },
                SavedCrosshair {
                    name: "Tiny Dot".to_owned(),
                    created: "01.12.2026".to_owned(),
                    kind: PresetKind::Dot,
                    thickness: 4.0,
                    gap: 0.0,
                    length: 0.0,
                    color: egui::Color32::from_rgb(230, 232, 235),
                    opacity: 255,
                },
                SavedCrosshair {
                    name: "Frost Ring".to_owned(),
                    created: "28.11.2026".to_owned(),
                    kind: PresetKind::Ring,
                    thickness: 2.0,
                    gap: 0.0,
                    length: 30.0,
                    color: egui::Color32::from_rgb(77, 208, 225),
                    opacity: 255,
                },
            ],
        }
    }

    fn add(&mut self, preset: SavedCrosshair) {
        self.saved_crosshairs.push(preset);
    }

    fn remove(&mut self, index: usize) {
        if index < self.saved_crosshairs.len() {
            self.saved_crosshairs.remove(index);
        }
    }
}

// ---------------------------------------------------------------------------
// Состояние вкладок
// ---------------------------------------------------------------------------

/// Какая вкладка открыта в CentralPanel.
#[derive(Clone, Copy, PartialEq, Eq)]
enum ViewState {
    Library,
    Designer,
    Settings,
}

impl ViewState {
    fn label(self) -> &'static str {
        match self {
            Self::Library => "My Library",
            Self::Designer => "Designer",
            Self::Settings => "Settings",
        }
    }

    fn icon(self) -> Icon {
        match self {
            Self::Library => Icon::Library,
            Self::Designer => Icon::Designer,
            Self::Settings => Icon::Settings,
        }
    }
}

#[derive(Clone, Copy)]
enum Icon {
    Library,
    Designer,
    Settings,
    Discord,
}

// ---------------------------------------------------------------------------
// Приложение
// ---------------------------------------------------------------------------

pub struct SettingsApp {
    view: ViewState,
    crosshair: Crosshair,
    shared: Arc<Mutex<Crosshair>>,
    tx: Sender<Crosshair>,
    overlay_on: bool,
    note: String,
    /// Серое пояснение под заголовком уведомления.
    note_hint: Option<String>,
    note_until: f64,
    /// Тёмный заголовок окна применяем один раз, на первом кадре.
    dark_titlebar_done: bool,
    /// Глобальное состояние библиотеки (сохранённые прицелы).
    library: LibraryState,
    /// Индекс пресета, который сейчас применён к оверлею.
    active_preset: Option<usize>,
    /// Модальное окно «Save to Library».
    save_dialog_open: bool,
    save_name: String,
    save_focus_done: bool,
    /// Ссылка, которую не удалось скопировать автоматически.
    /// Пока поле заполнено, показывается модальное окно с текстом ссылки.
    share_fallback: Option<String>,
    // Демо-значения редактора.
    demo_kind: PresetKind,
    demo_thickness: f32,
    demo_gap: f32,
    demo_len: f32,
    demo_color: egui::Color32,
    /// Прозрачность в процентах: 0 — полностью видимый, 100 — невидимый.
    demo_transparency: f32,
    // Демо-настройки.
    demo_fps: bool,
    demo_grid: bool,
    demo_theme: bool,
    demo_always_on_top: bool,
}

impl SettingsApp {
    pub fn new(
        cc: &eframe::CreationContext<'_>,
        shared: Arc<Mutex<Crosshair>>,
        tx: Sender<Crosshair>,
    ) -> Self {
        configure_style(&cc.egui_ctx);

        let crosshair = *crosshair::lock(&shared);

        let demo_thickness = 2.0;
        let demo_gap = 6.0;
        let demo_len = 42.0;
        let demo_transparency = transparency_from_opacity(crosshair.opacity);

        Self {
            view: ViewState::Library,
            overlay_on: crosshair.visible,
            crosshair,
            shared,
            tx,
            note: String::new(),
            note_hint: None,
            note_until: 0.0,
            dark_titlebar_done: false,
            library: LibraryState::seeded(),
            active_preset: None,
            save_dialog_open: false,
            save_name: String::new(),
            save_focus_done: false,
            share_fallback: None,
            demo_kind: PresetKind::Cross,
            demo_thickness,
            demo_gap,
            demo_len,
            demo_color: ACCENT,
            demo_transparency,
            demo_fps: false,
            demo_grid: true,
            demo_theme: true,
            demo_always_on_top: true,
        }
    }

    /// Показывает всплывающее уведомление на несколько секунд.
    fn notify(&mut self, ctx: &egui::Context, text: impl Into<String>) {
        self.note = text.into();
        self.note_hint = None;
        self.note_until = ctx.input(|input| input.time) + 3.0;
        ctx.request_repaint();
    }

    /// Уведомление-карточка: жирный заголовок + серое мелкое пояснение.
    fn notify_card(
        &mut self,
        ctx: &egui::Context,
        title: impl Into<String>,
        hint: impl Into<String>,
    ) {
        self.note = title.into();
        self.note_hint = Some(hint.into());
        self.note_until = ctx.input(|input| input.time) + 3.0;
        ctx.request_repaint();
    }

    /// Живое переключение видимости оверлея (не сохранение).
    fn set_overlay_visible(&mut self, visible: bool) {
        self.overlay_on = visible;
        self.crosshair.visible = visible;
        *crosshair::lock(&self.shared) = self.crosshair;
        if let Err(error) = self.tx.send(self.crosshair) {
            eprintln!("[ui] не удалось отправить настройки в оверлей: {error}");
        }
    }
}

// ---------------------------------------------------------------------------
// Панели
// ---------------------------------------------------------------------------

impl SettingsApp {
    fn left_panel(&mut self, ctx: &egui::Context) {
        let mut next_view: Option<ViewState> = None;
        let mut discord_clicked = false;
        let rail = rail_width(ctx);
        let rail_pad = if rail < RAIL_WIDE { 6.0 } else { 10.0 };

        egui::SidePanel::left("nav_rail")
            .exact_width(rail)
            .resizable(false)
            .show_separator_line(false)
            .frame(
                egui::Frame::none()
                    .fill(RAIL_BG)
                    .inner_margin(egui::Margin::symmetric(rail_pad, 14.0)),
            )
            .show(ctx, |ui| {
                let rect = ui.max_rect();

                ui.with_layout(egui::Layout::top_down(egui::Align::Center), |ui| {
                    let (logo_rect, _) =
                        ui.allocate_exact_size(egui::vec2(40.0, 40.0), egui::Sense::hover());
                    draw_logo(ui.painter(), logo_rect, ACCENT);
                    ui.add_space(18.0);

                    for view in [ViewState::Library, ViewState::Designer, ViewState::Settings] {
                        if nav_button(ui, self.view == view, view.label(), view.icon()).clicked() {
                            next_view = Some(view);
                        }
                        ui.add_space(6.0);
                    }

                    // Прижимаем Discord и версию к низу рельса.
                    ui.with_layout(egui::Layout::bottom_up(egui::Align::Center), |ui| {
                        ui.add_space(4.0);
                        ui.label(egui::RichText::new("v0.1").small().color(MUTED_DIM));
                        ui.add_space(12.0);
                        if nav_button(ui, false, "Discord", Icon::Discord).clicked() {
                            discord_clicked = true;
                        }
                    });
                });

                ui.painter().line_segment(
                    [
                        egui::pos2(rect.right(), rect.top()),
                        egui::pos2(rect.right(), rect.bottom()),
                    ],
                    egui::Stroke::new(1.0_f32, BORDER),
                );
            });

        if let Some(view) = next_view {
            self.view = view;
            self.notify(ctx, format!("Открыта вкладка «{}»", view.label()));
        }
        if discord_clicked {
            self.notify(ctx, "Discord: приглашение в сообщество (заглушка)");
        }
    }

    fn top_panel(&mut self, ctx: &egui::Context) {
        let mut toggle_clicked = false;
        let mut share_clicked = false;
        let mut avatar_clicked = false;

        let narrow = narrow_layout(ctx);

        egui::TopBottomPanel::top("top_bar")
            .exact_height(TOP_HEIGHT)
            .show_separator_line(false)
            .frame(
                egui::Frame::none()
                    .fill(TOP_BG)
                    .inner_margin(egui::Margin::symmetric(18.0, 10.0)),
            )
            .show(ctx, |ui| {
                let rect = ui.max_rect();

                if narrow {
                    // Узкая шапка: всё в одной строке, чтобы действия
                    // не уезжали за пределы панели. На очень узких окнах
                    // аватар скрывается — Share и On/Off остаются.
                    let very_narrow = ctx.screen_rect().width() < 430.0;
                    ui.horizontal_centered(|ui| {
                        brand(ui);
                        ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                            if !very_narrow && avatar_button(ui).clicked() {
                                avatar_clicked = true;
                            }
                            if !very_narrow {
                                ui.add_space(6.0);
                            }
                            if top_action(ui, "Share").clicked() {
                                share_clicked = true;
                            }
                            ui.add_space(6.0);
                            if toggle_pill(ui, self.overlay_on).clicked() {
                                toggle_clicked = true;
                            }
                        });
                    });
                } else {
                    ui.horizontal_centered(|ui| {
                        brand(ui);
                        ui.add_space(16.0);

                        // Центр: переключатель оверлея. Ширины — доли
                        // доступного места, без жёстких пикселей.
                        let remaining = ui.available_width();
                        let right_width = clamp_value(remaining * 0.30, 190.0, 230.0);
                        let center_width = (remaining - right_width).max(0.0);
                        ui.allocate_ui_with_layout(
                            egui::vec2(center_width, 42.0),
                            egui::Layout::left_to_right(egui::Align::Center),
                            |ui| {
                                let group_width =
                                    clamp_value(ui.available_width() * 0.45, 130.0, 180.0);
                                let offset = ((ui.available_width() - group_width) * 0.5).max(0.0);
                                ui.add_space(offset);

                                ui.label(egui::RichText::new("Оверлей").small().color(MUTED));
                                ui.add_space(4.0);
                                if toggle_pill(ui, self.overlay_on).clicked() {
                                    toggle_clicked = true;
                                }
                            },
                        );

                        // Справа: Share и аватар.
                        ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                            if avatar_button(ui).clicked() {
                                avatar_clicked = true;
                            }
                            ui.add_space(6.0);
                            if top_action(ui, "Share").clicked() {
                                share_clicked = true;
                            }
                        });
                    });
                }

                ui.painter().line_segment(
                    [
                        egui::pos2(rect.left(), rect.bottom()),
                        egui::pos2(rect.right(), rect.bottom()),
                    ],
                    egui::Stroke::new(1.0_f32, BORDER),
                );
            });

        if toggle_clicked {
            let visible = !self.overlay_on;
            self.set_overlay_visible(visible);
            self.notify(
                ctx,
                if visible {
                    "Оверлей включён"
                } else {
                    "Оверлей скрыт"
                },
            );
        }
        if share_clicked {
            self.share_current(ctx);
        }
        if avatar_clicked {
            self.notify_card(ctx, "Аккаунт", "вход и синхронизация — заглушка");
        }
    }

    // -----------------------------------------------------------------------
    // Центральные вкладки
    // -----------------------------------------------------------------------

    fn library_view(&mut self, ui: &mut egui::Ui) {
        ui.horizontal(|ui| {
            ui.label(
                egui::RichText::new("My Library")
                    .strong()
                    .size(26.0)
                    .color(TEXT),
            );
            ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                egui::Frame::none()
                    .fill(ACCENT_DIM)
                    .rounding(egui::Rounding::same(10.0))
                    .inner_margin(egui::Margin::symmetric(10.0, 4.0))
                    .show(ui, |ui| {
                        ui.label(
                            egui::RichText::new(format!(
                                "{} saved",
                                self.library.saved_crosshairs.len()
                            ))
                            .small()
                            .color(ACCENT),
                        );
                    });
            });
        });
        ui.add(
            egui::Label::new(
                egui::RichText::new("Сохранённые прицелы: превью, дата, Use / Edit / Delete.")
                    .small()
                    .color(MUTED),
            )
            .wrap(),
        );

        ui.add_space(16.0);

        if self.library.saved_crosshairs.is_empty() {
            egui::Frame::none()
                .fill(CARD_BG)
                .rounding(egui::Rounding::same(16.0))
                .stroke(egui::Stroke::new(1.0_f32, BORDER))
                .inner_margin(egui::Margin::symmetric(24.0, 40.0))
                .show(ui, |ui| {
                    ui.set_width(ui.available_width());
                    ui.vertical_centered(|ui| {
                        ui.label(
                            egui::RichText::new("Библиотека пуста")
                                .strong()
                                .size(18.0)
                                .color(TEXT),
                        );
                        ui.add(
                            egui::Label::new(
                                egui::RichText::new(
                                    "Открой Designer, настрой прицел и нажми Save to Library.",
                                )
                                .small()
                                .color(MUTED),
                            )
                            .wrap(),
                        );
                        ui.add_space(12.0);
                        let button_width = clamp_value(ui.available_width() * 0.6, 130.0, 180.0);
                        if accent_button(ui, "Open Designer", button_width).clicked() {
                            self.view = ViewState::Designer;
                        }
                    });
                });
            return;
        }

        let available = ui.available_width();
        let gap = clamp_value(available * 0.02, 8.0, 14.0);
        let columns = (((available + gap) / (CARD_MIN_WIDTH + gap)).floor() as usize).clamp(1, 4);
        let width = ((available - gap * (columns as f32 - 1.0)) / columns as f32).max(0.0);

        let mut use_preset: Option<usize> = None;
        let mut edit: Option<usize> = None;
        let mut delete: Option<usize> = None;

        let saved = &self.library.saved_crosshairs;
        let total = saved.len();
        for start in (0..total).step_by(columns) {
            ui.horizontal(|ui| {
                ui.spacing_mut().item_spacing.x = 0.0;
                for index in start..(start + columns).min(total) {
                    if index > start {
                        ui.add_space(gap);
                    }
                    let active = self.active_preset == Some(index);
                    let actions = library_card(ui, width, &saved[index], active);
                    if actions.use_preset {
                        use_preset = Some(index);
                    }
                    if actions.edit {
                        edit = Some(index);
                    }
                    if actions.delete {
                        delete = Some(index);
                    }
                }
            });
            ui.add_space(gap);
        }

        if let Some(index) = use_preset {
            self.use_saved(ui.ctx(), index);
        }
        if let Some(index) = edit {
            self.edit_saved(ui.ctx(), index);
        }
        if let Some(index) = delete {
            self.delete_saved(ui.ctx(), index);
        }
    }

    /// Загружает сохранённый пресет обратно в Designer.
    fn edit_saved(&mut self, ctx: &egui::Context, index: usize) {
        let Some(item) = self.library.saved_crosshairs.get(index).cloned() else {
            return;
        };
        self.demo_kind = item.kind;
        self.demo_thickness = item.thickness;
        self.demo_gap = item.gap;
        self.demo_len = item.length;
        self.demo_color = item.color;
        self.demo_transparency = transparency_from_opacity(item.opacity);
        self.view = ViewState::Designer;
        self.notify_card(
            ctx,
            format!("Edit «{}»", item.name),
            "пресет загружен в Designer",
        );
    }

    /// Применяет сохранённый пресет к оверлею.
    fn use_saved(&mut self, ctx: &egui::Context, index: usize) {
        let Some(item) = self.library.saved_crosshairs.get(index).cloned() else {
            return;
        };
        self.crosshair = crosshair_from_preset(&item, &self.crosshair);
        self.crosshair.visible = true;
        self.overlay_on = true;
        *crosshair::lock(&self.shared) = self.crosshair;
        if let Err(error) = self.tx.send(self.crosshair) {
            eprintln!("[ui] не удалось отправить настройки в оверлей: {error}");
        }
        self.active_preset = Some(index);
        self.notify_card(
            ctx,
            format!("Using «{}»", item.name),
            "прицел применён к оверлею",
        );
    }

    /// Удаляет пресет из библиотеки.
    fn delete_saved(&mut self, ctx: &egui::Context, index: usize) {
        let Some(item) = self.library.saved_crosshairs.get(index) else {
            return;
        };
        let name = item.name.clone();
        self.library.remove(index);
        // Сдвигаем отметку активного пресета после удаления.
        self.active_preset = match self.active_preset {
            Some(active) if active == index => None,
            Some(active) if active > index => Some(active - 1),
            other => other,
        };
        self.notify(ctx, format!("«{name}» удалён из My Library"));
    }

    fn open_save_dialog(&mut self) {
        self.save_dialog_open = true;
        self.save_name.clear();
        self.save_focus_done = false;
    }

    fn close_save_dialog(&mut self) {
        self.save_dialog_open = false;
        self.save_name.clear();
        self.save_focus_done = false;
    }

    /// Собирает ссылку на веб-версию с текущими настройками Designer.
    fn build_share_url(&self) -> anyhow::Result<String> {
        // Имя берём у активного пресета, иначе — нейтральное.
        let name = self
            .active_preset
            .and_then(|index| self.library.saved_crosshairs.get(index))
            .map(|item| item.name.clone())
            .unwrap_or_else(|| "Custom Crosshair".to_owned());

        let [red, green, blue, _alpha] = self.demo_color.to_srgba_unmultiplied();
        let payload = SharePayload {
            name,
            created: today_label(),
            kind: self.demo_kind.code(),
            thickness: self.demo_thickness,
            gap: self.demo_gap,
            length: self.demo_len,
            color: [red, green, blue, 255],
            opacity: opacity_from_transparency(self.demo_transparency),
        };

        let json = serde_json::to_string(&payload)
            .context("не удалось сериализовать настройки прицела")?;

        Ok(format!(
            "{}/?d={}",
            SHARE_ORIGIN.trim_end_matches('/'),
            base64_url_encode(json.as_bytes())
        ))
    }

    /// Копирует ссылку в буфер обмена; при ошибке открывает окно с текстом.
    fn share_current(&mut self, ctx: &egui::Context) {
        match self.build_share_url() {
            Ok(url) => match copy_to_clipboard(&url) {
                Ok(()) => self.notify(ctx, "Ссылка скопирована!"),
                Err(error) => {
                    eprintln!("[ui] буфер обмена недоступен: {error:#}");
                    self.share_fallback = Some(url);
                }
            },
            Err(error) => self.notify(ctx, format!("Не удалось создать ссылку: {error}")),
        }
    }

    /// Модальное окно на случай, если буфер обмена недоступен.
    fn share_dialog(&mut self, ctx: &egui::Context) {
        let Some(url) = self.share_fallback.clone() else {
            return;
        };

        let mut open = true;
        let mut close = false;
        let mut retry = false;

        egui::Window::new("Share")
            .id(egui::Id::new("share_fallback_modal"))
            .order(egui::Order::Foreground)
            .collapsible(false)
            .resizable(false)
            .anchor(egui::Align2::CENTER_CENTER, egui::Vec2::ZERO)
            .open(&mut open)
            .frame(
                egui::Frame::window(&ctx.style())
                    .fill(CARD_BG)
                    .rounding(egui::Rounding::same(16.0))
                    .stroke(egui::Stroke::new(1.0_f32, BORDER))
                    .inner_margin(egui::Margin::symmetric(20.0, 16.0)),
            )
            .show(ctx, |ui| {
                ui.set_width(clamp_value(ctx.screen_rect().width() - 60.0, 260.0, 420.0));
                ui.label(
                    egui::RichText::new("Буфер обмена недоступен")
                        .strong()
                        .color(TEXT),
                );
                ui.label(
                    egui::RichText::new("Скопируйте ссылку вручную:")
                        .small()
                        .color(MUTED),
                );
                ui.add_space(6.0);

                // TextEdit только для выделения и Ctrl+C: правки не сохраняются.
                let mut text = url.clone();
                ui.add(
                    egui::TextEdit::multiline(&mut text)
                        .desired_rows(3)
                        .desired_width(f32::INFINITY)
                        .font(egui::TextStyle::Monospace),
                );

                ui.add_space(12.0);
                ui.horizontal(|ui| {
                    let copy = egui::Button::new(
                        egui::RichText::new("Копировать ещё раз")
                            .strong()
                            .color(egui::Color32::from_rgb(6, 26, 14)),
                    )
                    .fill(ACCENT)
                    .stroke(egui::Stroke::NONE)
                    .rounding(egui::Rounding::same(10.0))
                    .min_size(egui::vec2(160.0, 32.0));
                    if ui.add(copy).clicked() {
                        retry = true;
                    }

                    let cancel = egui::Button::new(egui::RichText::new("Закрыть").color(MUTED))
                        .fill(CARD_HOVER)
                        .stroke(egui::Stroke::new(1.0_f32, BORDER))
                        .rounding(egui::Rounding::same(10.0))
                        .min_size(egui::vec2(90.0, 32.0));
                    if ui.add(cancel).clicked() {
                        close = true;
                    }
                });
            });

        if retry {
            match copy_to_clipboard(&url) {
                Ok(()) => {
                    self.share_fallback = None;
                    self.notify(ctx, "Ссылка скопирована!");
                }
                Err(error) => self.notify(ctx, format!("Буфер всё ещё недоступен: {error}")),
            }
        } else if close || !open {
            self.share_fallback = None;
        }
    }

    /// Сохраняет текущие настройки Designer в глобальный стейт библиотеки.
    fn save_current_to_library(&mut self, ctx: &egui::Context) {
        let name = self.save_name.trim().to_owned();
        if name.is_empty() {
            return;
        }
        self.library.add(SavedCrosshair {
            name: name.clone(),
            created: today_label(),
            kind: self.demo_kind,
            thickness: self.demo_thickness,
            gap: self.demo_gap,
            length: self.demo_len,
            color: self.demo_color,
            opacity: opacity_from_transparency(self.demo_transparency),
        });
        self.close_save_dialog();
        self.view = ViewState::Library;
        self.notify_card(
            ctx,
            format!("Saved «{name}»"),
            "пресет добавлен в My Library",
        );
    }

    /// Модальное окно ввода названия пресета.
    fn save_dialog(&mut self, ctx: &egui::Context) {
        if !self.save_dialog_open {
            return;
        }

        let mut open = true;
        let mut save = false;
        let mut cancel = false;

        egui::Window::new("Save to Library")
            .id(egui::Id::new("save_to_library_modal"))
            .order(egui::Order::Foreground)
            .collapsible(false)
            .resizable(false)
            .anchor(egui::Align2::CENTER_CENTER, egui::Vec2::ZERO)
            .open(&mut open)
            .frame(
                egui::Frame::window(&ctx.style())
                    .fill(CARD_BG)
                    .rounding(egui::Rounding::same(16.0))
                    .stroke(egui::Stroke::new(1.0_f32, BORDER))
                    .inner_margin(egui::Margin::symmetric(20.0, 16.0)),
            )
            .show(ctx, |ui| {
                // На узком экране окно сжимается, но не выходит за его пределы.
                ui.set_width(clamp_value(ctx.screen_rect().width() - 60.0, 240.0, 340.0));
                ui.label(egui::RichText::new("Название пресета").small().color(MUTED));
                ui.add_space(4.0);

                let response = ui.add(
                    egui::TextEdit::singleline(&mut self.save_name)
                        .hint_text("Например, Neon Fang")
                        .desired_width(f32::INFINITY),
                );
                if !self.save_focus_done {
                    response.request_focus();
                    self.save_focus_done = true;
                }

                if response.lost_focus() && ui.input(|input| input.key_pressed(egui::Key::Enter)) {
                    save = true;
                }
                if ui.input(|input| input.key_pressed(egui::Key::Escape)) {
                    cancel = true;
                }

                ui.add_space(4.0);
                ui.label(
                    egui::RichText::new(format!(
                        "Тип: {} · цвет, толщина, зазор и прозрачность сохранятся",
                        self.demo_kind.label()
                    ))
                    .small()
                    .color(MUTED_DIM),
                );
                ui.add_space(14.0);

                ui.horizontal(|ui| {
                    let can_save = !self.save_name.trim().is_empty();
                    let save_button = egui::Button::new(
                        egui::RichText::new("Save")
                            .strong()
                            .color(egui::Color32::from_rgb(6, 26, 14)),
                    )
                    .fill(ACCENT)
                    .stroke(egui::Stroke::NONE)
                    .rounding(egui::Rounding::same(10.0))
                    .min_size(egui::vec2(110.0, 32.0));
                    if ui.add_enabled(can_save, save_button).clicked() {
                        save = true;
                    }

                    let cancel_button =
                        egui::Button::new(egui::RichText::new("Cancel").color(MUTED))
                            .fill(CARD_HOVER)
                            .stroke(egui::Stroke::new(1.0_f32, BORDER))
                            .rounding(egui::Rounding::same(10.0))
                            .min_size(egui::vec2(90.0, 32.0));
                    if ui.add(cancel_button).clicked() {
                        cancel = true;
                    }
                });
            });

        if save && !self.save_name.trim().is_empty() {
            self.save_current_to_library(ctx);
        } else if cancel || !open {
            self.close_save_dialog();
        }
    }

    fn designer_view(&mut self, ui: &mut egui::Ui) {
        view_heading(
            ui,
            "Designer",
            "Настройте прицел и сохраните его в My Library.",
        );
        ui.add_space(14.0);

        let mut save_clicked = false;
        let mut reset_clicked = false;
        let narrow = ui.available_width() < 620.0;

        if narrow {
            // Узкая раскладка (телефон): превью над панелью параметров.
            let width = ui.available_width();
            let preview_height = clamp_value(width * 0.62, 180.0, 260.0);
            self.designer_preview(ui, width, preview_height);
            ui.add_space(12.0);
            self.designer_controls(ui, width, 0.0, &mut save_clicked, &mut reset_clicked);
        } else {
            let gap = clamp_value(ui.available_width() * 0.02, 10.0, 16.0);
            let preview_width = clamp_value(ui.available_width() * 0.32, 240.0, 300.0);
            let settings_width = (ui.available_width() - preview_width - gap).max(0.0);
            let panel_height = 410.0;

            ui.horizontal(|ui| {
                ui.spacing_mut().item_spacing.x = 0.0;
                self.designer_preview(ui, preview_width, panel_height);
                ui.add_space(gap);
                ui.allocate_ui_with_layout(
                    egui::vec2(settings_width, panel_height),
                    egui::Layout::top_down(egui::Align::Min),
                    |ui| {
                        ui.set_min_size(egui::vec2(settings_width, panel_height));
                        self.designer_controls(
                            ui,
                            settings_width,
                            panel_height,
                            &mut save_clicked,
                            &mut reset_clicked,
                        );
                    },
                );
            });
        }

        if save_clicked {
            self.open_save_dialog();
        }
        if reset_clicked {
            self.demo_kind = PresetKind::Cross;
            self.demo_thickness = 2.0;
            self.demo_gap = 4.0;
            self.demo_len = 20.0;
            self.demo_color = ACCENT;
            self.demo_transparency = 0.0;
            self.notify(ui.ctx(), "Демо-параметры сброшены");
        }
    }

    /// Карточка с живым превью прицела.
    fn designer_preview(&mut self, ui: &mut egui::Ui, width: f32, height: f32) {
        ui.allocate_ui_with_layout(
            egui::vec2(width, height),
            egui::Layout::top_down(egui::Align::Min),
            |ui| {
                ui.set_min_size(egui::vec2(width, height));
                let rect = ui.max_rect();
                let painter = ui.painter();
                painter.rect_filled(rect, egui::Rounding::same(14.0), CARD_BG);
                painter.rect_stroke(
                    rect,
                    egui::Rounding::same(14.0),
                    egui::Stroke::new(1.0_f32, BORDER),
                );

                // Превью занимает карточку целиком, кроме подписи снизу,
                // поэтому прицел всегда остаётся по центру.
                let preview = egui::Rect::from_min_max(
                    egui::pos2(rect.left() + 17.0, rect.top() + 18.0),
                    egui::pos2(rect.right() - 17.0, rect.bottom() - 42.0),
                );
                painter.rect_filled(preview, egui::Rounding::same(10.0), PREVIEW_BG);
                paint_preview_grid(painter, preview);
                paint_demo_cross(
                    painter,
                    preview.center(),
                    self.demo_kind,
                    self.demo_thickness,
                    self.demo_gap,
                    self.demo_len,
                    self.demo_color,
                    opacity_from_transparency(self.demo_transparency),
                );

                painter.text(
                    egui::pos2(rect.center().x, rect.bottom() - 22.0),
                    egui::Align2::CENTER_CENTER,
                    "Live preview (demo)",
                    egui::FontId::proportional(11.0),
                    MUTED,
                );
            },
        );
    }

    /// Панель параметров Designer.
    ///
    /// `min_height` > 0 растягивает карточку по высоте превью в широкой раскладке.
    fn designer_controls(
        &mut self,
        ui: &mut egui::Ui,
        width: f32,
        min_height: f32,
        save_clicked: &mut bool,
        reset_clicked: &mut bool,
    ) {
        egui::Frame::none()
            .fill(CARD_BG)
            .rounding(egui::Rounding::same(14.0))
            .stroke(egui::Stroke::new(1.0_f32, BORDER))
            .inner_margin(egui::Margin::symmetric(16.0, 14.0))
            .show(ui, |ui| {
                ui.set_width((width - 32.0).max(120.0));
                if min_height > 0.0 {
                    ui.set_min_height((min_height - 28.0).max(0.0));
                }

                ui.horizontal(|ui| {
                    ui.label(
                        egui::RichText::new("Crosshair")
                            .strong()
                            .size(16.0)
                            .color(TEXT),
                    );
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        ui.label(egui::RichText::new("DEMO").small().color(ACCENT));
                    });
                });
                ui.label(
                    egui::RichText::new("Форма и размеры (заглушка)")
                        .small()
                        .color(MUTED),
                );
                ui.add_space(10.0);

                // Подписи над ползунками: так они не обрезаются на узком экране.
                ui.label(
                    egui::RichText::new(format!("Толщина · {:.1}", self.demo_thickness))
                        .small()
                        .color(MUTED),
                );
                ui.add(egui::Slider::new(&mut self.demo_thickness, 1.0..=20.0));
                ui.label(
                    egui::RichText::new(format!("Отступ от центра · {:.1}", self.demo_gap))
                        .small()
                        .color(MUTED),
                );
                ui.add(egui::Slider::new(&mut self.demo_gap, 0.0..=40.0));
                ui.label(
                    egui::RichText::new(format!("Длина лучей · {:.1}", self.demo_len))
                        .small()
                        .color(MUTED),
                );
                ui.add(egui::Slider::new(&mut self.demo_len, 0.5..=100.0));

                ui.add_space(8.0);
                ui.label(egui::RichText::new("Тип").small().color(MUTED));
                ui.horizontal_wrapped(|ui| {
                    for kind in [PresetKind::Cross, PresetKind::Dot, PresetKind::Ring] {
                        let selected = self.demo_kind == kind;
                        let button = egui::Button::new(
                            egui::RichText::new(kind.label())
                                .size(12.0)
                                .color(if selected { ACCENT } else { TEXT }),
                        )
                        .fill(if selected { ACCENT_DIM } else { CARD_HOVER })
                        .stroke(egui::Stroke::new(
                            1.0_f32,
                            if selected { ACCENT } else { BORDER },
                        ))
                        .rounding(egui::Rounding::same(8.0))
                        .min_size(egui::vec2(74.0, 28.0));
                        if ui.add(button).clicked() {
                            self.demo_kind = kind;
                        }
                    }
                });

                ui.add_space(8.0);
                ui.label(egui::RichText::new("Цвет").small().color(MUTED));
                ui.horizontal_wrapped(|ui| {
                    for color in [
                        ACCENT,
                        egui::Color32::from_rgb(77, 208, 225),
                        egui::Color32::from_rgb(255, 82, 82),
                        egui::Color32::from_rgb(255, 200, 87),
                        egui::Color32::from_rgb(230, 232, 235),
                    ] {
                        let (rect, response) =
                            ui.allocate_exact_size(egui::vec2(24.0, 24.0), egui::Sense::click());
                        ui.painter().circle_filled(rect.center(), 10.0, color);
                        if self.demo_color == color {
                            ui.painter().circle_stroke(
                                rect.center(),
                                12.0,
                                egui::Stroke::new(2.0_f32, TEXT),
                            );
                        }
                        if response.clicked() {
                            self.demo_color = color;
                        }
                    }
                    ui.color_edit_button_srgba(&mut self.demo_color);
                });

                ui.add_space(8.0);
                ui.label(egui::RichText::new("Прозрачность").small().color(MUTED));
                ui.add(
                    egui::Slider::new(&mut self.demo_transparency, 0.0..=100.0)
                        .suffix("%")
                        .max_decimals(0),
                );

                ui.add_space(12.0);
                ui.horizontal_wrapped(|ui| {
                    let save = egui::Button::new(
                        egui::RichText::new("Save to Library")
                            .strong()
                            .color(egui::Color32::from_rgb(7, 22, 13)),
                    )
                    .fill(ACCENT)
                    .rounding(egui::Rounding::same(8.0))
                    .min_size(egui::vec2(150.0, 32.0));
                    if ui.add(save).clicked() {
                        *save_clicked = true;
                    }
                    let reset = egui::Button::new(egui::RichText::new("Reset").color(MUTED))
                        .fill(CARD_HOVER)
                        .rounding(egui::Rounding::same(8.0))
                        .min_size(egui::vec2(80.0, 32.0));
                    if ui.add(reset).clicked() {
                        *reset_clicked = true;
                    }
                });

                ui.add_space(10.0);
                ui.add(
                    egui::Label::new(
                        egui::RichText::new("Пресет сохранится в My Library, оверлей не меняется.")
                            .small()
                            .color(MUTED_DIM),
                    )
                    .wrap(),
                );
            });
    }

    fn settings_view(&mut self, ui: &mut egui::Ui) {
        view_heading(
            ui,
            "Settings",
            "Настройки приложения. Переключатели — демонстрационные заглушки.",
        );
        ui.add_space(14.0);

        settings_card(ui, "Appearance", |ui| {
            ui.checkbox(&mut self.demo_grid, "Показывать сетку в превью");
            ui.checkbox(&mut self.demo_theme, "Тёмная тема");
            ui.label(
                egui::RichText::new("Акцентный цвет: неоново-зелёный")
                    .small()
                    .color(MUTED),
            );
        });

        settings_card(ui, "Overlay", |ui| {
            ui.checkbox(&mut self.demo_always_on_top, "Always on top");
            ui.checkbox(&mut self.demo_fps, "Show FPS counter");
            ui.label(
                egui::RichText::new("Горячая клавиша: F8 — показать / скрыть")
                    .small()
                    .color(MUTED),
            );
        });

        settings_card(ui, "Danger zone", |ui| {
            let reset = egui::Button::new(egui::RichText::new("Reset all settings").color(DANGER))
                .fill(egui::Color32::from_rgb(43, 25, 29))
                .stroke(egui::Stroke::new(
                    1.0_f32,
                    egui::Color32::from_rgb(92, 38, 43),
                ))
                .rounding(egui::Rounding::same(8.0))
                .min_size(egui::vec2(
                    clamp_value(ui.available_width() * 0.6, 150.0, 190.0),
                    30.0,
                ));
            if ui.add(reset).clicked() {
                self.notify_card(
                    ui.ctx(),
                    "Reset all settings",
                    "сброс отключён в этом каркасе",
                );
            }
        });

        ui.add_space(4.0);
    }

    fn draw_toast(&mut self, ctx: &egui::Context) {
        if self.note.is_empty() {
            return;
        }
        let now = ctx.input(|input| input.time);
        if now > self.note_until {
            self.note.clear();
            self.note_hint = None;
            return;
        }

        let title = self.note.clone();
        let hint = self.note_hint.clone();
        egui::Area::new(egui::Id::new("ui_toast"))
            .anchor(egui::Align2::CENTER_BOTTOM, egui::vec2(0.0, -22.0))
            .order(egui::Order::Foreground)
            .show(ctx, |ui| {
                notification_card(ui, &title, hint.as_deref());
            });

        ctx.request_repaint_after(Duration::from_millis(120));
    }
}

// ---------------------------------------------------------------------------
// eframe::App
// ---------------------------------------------------------------------------

impl eframe::App for SettingsApp {
    fn update(&mut self, ctx: &egui::Context, frame: &mut eframe::Frame) {
        if !self.dark_titlebar_done {
            self.dark_titlebar_done = true;
            apply_dark_title_bar(frame);
        }

        // Раз в 250 мс обновляем состояние — чтобы подхватить переключение F8.
        ctx.request_repaint_after(Duration::from_millis(250));

        {
            let shared = crosshair::lock(&self.shared);
            if shared.visible != self.overlay_on {
                self.overlay_on = shared.visible;
            }
        }

        self.left_panel(ctx);
        self.top_panel(ctx);

        let pad = content_padding(ctx);

        egui::CentralPanel::default()
            .frame(
                egui::Frame::none()
                    .fill(BG)
                    .inner_margin(egui::Margin::symmetric(pad, 14.0)),
            )
            .show(ctx, |ui| {
                egui::ScrollArea::vertical()
                    .auto_shrink([false, false])
                    .show(ui, |ui| match self.view {
                        ViewState::Library => self.library_view(ui),
                        ViewState::Designer => self.designer_view(ui),
                        ViewState::Settings => self.settings_view(ui),
                    });
            });

        // Затемнение фона под модальными окнами.
        if self.save_dialog_open || self.share_fallback.is_some() {
            ctx.layer_painter(egui::LayerId::new(
                egui::Order::Middle,
                egui::Id::new("save_dialog_dim"),
            ))
            .rect_filled(
                ctx.screen_rect(),
                egui::Rounding::ZERO,
                egui::Color32::from_black_alpha(140),
            );
        }
        self.save_dialog(ctx);
        self.share_dialog(ctx);

        self.draw_toast(ctx);
    }
}

// ---------------------------------------------------------------------------
// Виджеты
// ---------------------------------------------------------------------------

fn nav_button(ui: &mut egui::Ui, selected: bool, tooltip: &str, icon: Icon) -> egui::Response {
    let (rect, response) = ui.allocate_exact_size(egui::vec2(46.0, 46.0), egui::Sense::click());
    let hovered = response.hovered();
    let painter = ui.painter();

    if selected {
        painter.rect_filled(rect, egui::Rounding::same(12.0), ACCENT_DIM);
        let bar = egui::Rect::from_min_size(
            egui::pos2(rect.left() + 1.0, rect.center().y - 10.0),
            egui::vec2(3.0, 20.0),
        );
        painter.rect_filled(bar, egui::Rounding::same(2.0), ACCENT);
    } else if hovered {
        painter.rect_filled(rect, egui::Rounding::same(12.0), CARD_BG);
    }

    let color = if selected {
        ACCENT
    } else if hovered {
        TEXT
    } else {
        MUTED
    };
    draw_icon(painter, icon, rect, color);

    response
        .on_hover_cursor(egui::CursorIcon::PointingHand)
        .on_hover_text(tooltip)
}

fn toggle_pill(ui: &mut egui::Ui, on: bool) -> egui::Response {
    let (rect, response) = ui.allocate_exact_size(egui::vec2(70.0, 28.0), egui::Sense::click());
    let painter = ui.painter();

    let fill = if on { DANGER } else { CARD_HOVER };
    painter.rect_filled(rect, egui::Rounding::same(14.0), fill);

    let knob_x = if on {
        rect.right() - 14.0
    } else {
        rect.left() + 14.0
    };
    painter.circle_filled(
        egui::pos2(knob_x, rect.center().y),
        10.0,
        egui::Color32::WHITE,
    );

    let (label, pos) = if on {
        ("On", egui::pos2(rect.left() + 22.0, rect.center().y))
    } else {
        ("Off", egui::pos2(rect.right() - 22.0, rect.center().y))
    };
    painter.text(
        pos,
        egui::Align2::CENTER_CENTER,
        label,
        egui::FontId::proportional(11.0),
        egui::Color32::WHITE,
    );

    response
        .on_hover_cursor(egui::CursorIcon::PointingHand)
        .on_hover_text("Показать / скрыть оверлей")
}

/// Логотип и название приложения в шапке.
///
/// На узких окнах название сокращается, чтобы не наезжать на тумблер.
fn brand(ui: &mut egui::Ui) {
    let compact = ui.ctx().screen_rect().width() < 560.0;
    let (logo_rect, _) = ui.allocate_exact_size(egui::vec2(30.0, 30.0), egui::Sense::hover());
    draw_logo(ui.painter(), logo_rect, ACCENT);
    ui.add_space(8.0);
    ui.label(
        egui::RichText::new(if compact {
            "Crosshair"
        } else {
            "Crosshair Rust"
        })
        .strong()
        .size(if compact { 16.0 } else { 18.0 })
        .color(TEXT),
    );
}

fn top_action(ui: &mut egui::Ui, text: &str) -> egui::Response {
    ui.add(
        egui::Button::new(egui::RichText::new(text).size(12.0).color(MUTED))
            .fill(CARD_BG)
            .stroke(egui::Stroke::new(1.0_f32, BORDER))
            .rounding(egui::Rounding::same(8.0))
            .min_size(egui::vec2(0.0, 28.0)),
    )
    .on_hover_cursor(egui::CursorIcon::PointingHand)
}

fn avatar_button(ui: &mut egui::Ui) -> egui::Response {
    let (rect, response) = ui.allocate_exact_size(egui::vec2(34.0, 34.0), egui::Sense::click());
    let painter = ui.painter();
    painter.circle_filled(rect.center(), 17.0, BLURPLE);
    painter.text(
        rect.center(),
        egui::Align2::CENTER_CENTER,
        "CR",
        egui::FontId::proportional(12.0),
        egui::Color32::WHITE,
    );
    response
        .on_hover_cursor(egui::CursorIcon::PointingHand)
        .on_hover_text("Аккаунт")
}

/// Кнопка-действие на карточке библиотеки.
struct LibraryAction {
    use_preset: bool,
    edit: bool,
    delete: bool,
}

/// Карточка сохранённого прицела: превью, название, дата и кнопки.
fn library_card(
    ui: &mut egui::Ui,
    width: f32,
    item: &SavedCrosshair,
    active: bool,
) -> LibraryAction {
    let mut action = LibraryAction {
        use_preset: false,
        edit: false,
        delete: false,
    };

    egui::Frame::none()
        .fill(CARD_BG)
        .rounding(egui::Rounding::same(16.0))
        .stroke(egui::Stroke::new(
            if active { 1.6_f32 } else { 1.0_f32 },
            if active { ACCENT } else { BORDER },
        ))
        .inner_margin(egui::Margin::same(14.0))
        .show(ui, |ui| {
            ui.set_width((width - 28.0).max(120.0));
            ui.vertical(|ui| {
                // Превью прицела (аналог SVG: рисуем векторно).
                let preview_height = clamp_value(ui.available_width() * 0.42, 100.0, 130.0);
                let (rect, _) = ui.allocate_exact_size(
                    egui::vec2(ui.available_width(), preview_height),
                    egui::Sense::hover(),
                );
                let painter = ui.painter();
                painter.rect_filled(rect, egui::Rounding::same(12.0), PREVIEW_BG);
                painter.circle_stroke(
                    rect.center(),
                    36.0,
                    egui::Stroke::new(1.0_f32, egui::Color32::from_rgb(50, 50, 50)),
                );
                paint_library_cross(painter, rect.center(), item);
                if active {
                    let badge = egui::Rect::from_min_size(
                        egui::pos2(rect.right() - 74.0, rect.top() + 8.0),
                        egui::vec2(66.0, 18.0),
                    );
                    painter.rect_filled(badge, egui::Rounding::same(9.0), ACCENT_DIM);
                    painter.text(
                        badge.center(),
                        egui::Align2::CENTER_CENTER,
                        "АКТИВЕН",
                        egui::FontId::proportional(9.5),
                        ACCENT,
                    );
                }

                ui.add_space(10.0);
                ui.add(
                    egui::Label::new(
                        egui::RichText::new(&item.name)
                            .strong()
                            .size(15.0)
                            .color(TEXT),
                    )
                    .wrap(),
                );
                ui.add(
                    egui::Label::new(
                        egui::RichText::new(format!("Создан {}", item.created))
                            .small()
                            .color(MUTED),
                    )
                    .wrap(),
                );
                ui.add(
                    egui::Label::new(
                        egui::RichText::new(format!(
                            "{} · толщина {:.1} · зазор {:.1} · прозрачность {:.0}%",
                            item.kind.label(),
                            item.thickness,
                            item.gap,
                            transparency_from_opacity(item.opacity)
                        ))
                        .small()
                        .color(MUTED_DIM),
                    )
                    .wrap(),
                );

                ui.add_space(10.0);
                let button_gap = 6.0;
                let button_width = ((ui.available_width() - button_gap * 2.0) / 3.0).max(44.0);
                ui.horizontal(|ui| {
                    if accent_button(ui, "Use", button_width).clicked() {
                        action.use_preset = true;
                    }
                    ui.add_space(button_gap);
                    if ghost_button(ui, "Edit", button_width).clicked() {
                        action.edit = true;
                    }
                    ui.add_space(button_gap);
                    if delete_button(ui, "Delete", button_width).clicked() {
                        action.delete = true;
                    }
                });
            });
        });

    action
}

/// Собирает рабочий `Crosshair` из пресета библиотеки.
///
/// Общие параметры (смещение, поворот, прозрачность) берутся из текущего
/// прицела, а слои полностью заменяются настройками пресета.
fn crosshair_from_preset(item: &SavedCrosshair, base: &Crosshair) -> Crosshair {
    let color = [
        item.color.r(),
        item.color.g(),
        item.color.b(),
        item.color.a(),
    ];
    let mut next = *base;
    next.opacity = item.opacity;
    next.cross = None;
    next.dot = None;
    next.ring = None;
    next.corners = None;

    match item.kind {
        PresetKind::Cross => {
            next.cross = Some(CrossCfg {
                thickness: item.thickness,
                gap: item.gap,
                top: true,
                bottom: true,
                left: true,
                right: true,
                len_top: item.length,
                len_bottom: item.length,
                len_left: item.length,
                len_right: item.length,
                color,
                round_caps: false,
            });
        }
        PresetKind::Dot => {
            next.dot = Some(DotCfg {
                radius: (item.thickness * 1.5).max(1.0),
                color,
            });
        }
        PresetKind::Ring => {
            next.ring = Some(RingCfg {
                radius: item.length.max(8.0),
                thickness: item.thickness,
                color,
            });
            next.dot = Some(DotCfg {
                radius: (item.thickness * 0.7).max(1.0),
                color,
            });
        }
    }

    next
}

/// Зелёная кнопка с тёмным текстом.
fn accent_button(ui: &mut egui::Ui, label: &str, width: f32) -> egui::Response {
    ui.add(
        egui::Button::new(
            egui::RichText::new(label)
                .size(12.5)
                .strong()
                .color(egui::Color32::from_rgb(7, 22, 13)),
        )
        .fill(ACCENT)
        .stroke(egui::Stroke::NONE)
        .rounding(egui::Rounding::same(10.0))
        .min_size(egui::vec2(width, 30.0)),
    )
    .on_hover_cursor(egui::CursorIcon::PointingHand)
}

/// Вторичная кнопка с нейтральным текстом.
fn ghost_button(ui: &mut egui::Ui, label: &str, width: f32) -> egui::Response {
    ui.add(
        egui::Button::new(egui::RichText::new(label).size(12.5).color(TEXT))
            .fill(CARD_HOVER)
            .stroke(egui::Stroke::new(1.0_f32, BORDER))
            .rounding(egui::Rounding::same(10.0))
            .min_size(egui::vec2(width, 30.0)),
    )
    .on_hover_cursor(egui::CursorIcon::PointingHand)
}

/// Вторичная кнопка удаления: красный текст, тёмный фон.
fn delete_button(ui: &mut egui::Ui, label: &str, width: f32) -> egui::Response {
    ui.add(
        egui::Button::new(egui::RichText::new(label).size(12.5).color(DANGER))
            .fill(CARD_HOVER)
            .stroke(egui::Stroke::new(1.0_f32, BORDER))
            .rounding(egui::Rounding::same(10.0))
            .min_size(egui::vec2(width, 30.0)),
    )
    .on_hover_cursor(egui::CursorIcon::PointingHand)
}

/// Переводит прозрачность в процентах (0 — полностью видимый, 100 — невидимый)
/// в альфу `Crosshair::opacity` (0..=255).
fn opacity_from_transparency(percent: f32) -> u8 {
    let percent = percent.clamp(0.0, 100.0);
    (255.0 * (1.0 - percent / 100.0)).round() as u8
}

/// Обратное преобразование: альфа 255 → 0 %, альфа 0 → 100 %.
fn transparency_from_opacity(opacity: u8) -> f32 {
    (100.0 * (1.0 - opacity as f32 / 255.0)).clamp(0.0, 100.0)
}

/// Текущая локальная дата в формате `ДД.ММ.ГГГГ`.
fn today_label() -> String {
    // SAFETY: GetLocalTime не принимает указателей и не может завершиться ошибкой.
    let time = unsafe { GetLocalTime() };
    format!("{:02}.{:02}.{}", time.wDay, time.wMonth, time.wYear)
}

/// URL-safe base64 без padding — тот же формат, что в `share.ts`.
///
/// Символы `+` и `/` заменены на `-` и `_`, хвостовые `=` не пишутся,
/// поэтому строка безопасна в query-параметре `?d=`.
fn base64_url_encode(bytes: &[u8]) -> String {
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

    let mut out = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for chunk in bytes.chunks(3) {
        let first = chunk[0] as u32;
        let second = match chunk.get(1) {
            Some(value) => *value as u32,
            None => 0,
        };
        let third = match chunk.get(2) {
            Some(value) => *value as u32,
            None => 0,
        };

        out.push(ALPHABET[(first >> 2) as usize] as char);
        out.push(ALPHABET[(((first & 0b11) << 4) | (second >> 4)) as usize] as char);
        if chunk.len() > 1 {
            out.push(ALPHABET[(((second & 0b1111) << 2) | (third >> 6)) as usize] as char);
        }
        if chunk.len() > 2 {
            out.push(ALPHABET[(third & 0b111111) as usize] as char);
        }
    }
    out
}

/// Копирует текст в системный буфер обмена.
fn copy_to_clipboard(text: &str) -> anyhow::Result<()> {
    let mut clipboard = arboard::Clipboard::new().context("не удалось открыть буфер обмена")?;
    clipboard
        .set_text(text.to_owned())
        .context("не удалось записать ссылку в буфер обмена")?;
    Ok(())
}

/// Карточка с зелёной обводкой: жирный заголовок и необязательное
/// серое пояснение мелким шрифтом.
///
/// Ширина задаётся по контенту (`set_min_width`/`set_max_width`), а `Label`
/// с `.wrap()` переносит текст по словам. `Frame` сам облегает содержимое,
/// поэтому обводка не обрезает текст.
fn notification_card(ui: &mut egui::Ui, title: &str, hint: Option<&str>) {
    egui::Frame::none()
        .fill(egui::Color32::from_rgb(31, 34, 39))
        .stroke(egui::Stroke::new(1.0_f32, ACCENT))
        .rounding(egui::Rounding::same(10.0))
        .inner_margin(egui::Margin::symmetric(18.0, 12.0))
        .show(ui, |ui| {
            // Достаточная ширина: заголовок и пояснение не рвутся по буквам,
            // но на узком экране уведомление сжимается вместе с окном.
            let screen = ui.ctx().screen_rect().width();
            ui.set_min_width(clamp_value(screen - 90.0, 220.0, 360.0));
            ui.set_max_width(clamp_value(screen - 60.0, 240.0, 520.0));

            ui.add(
                egui::Label::new(egui::RichText::new(title).strong().size(13.5).color(ACCENT))
                    .wrap(),
            );

            if let Some(hint) = hint {
                ui.add_space(3.0);
                ui.add(
                    egui::Label::new(egui::RichText::new(hint).small().weak().color(MUTED)).wrap(),
                );
            }
        });
}

fn settings_card(ui: &mut egui::Ui, title: &str, contents: impl FnOnce(&mut egui::Ui)) {
    egui::Frame::none()
        .fill(CARD_BG)
        .rounding(egui::Rounding::same(12.0))
        .stroke(egui::Stroke::new(1.0_f32, BORDER))
        .inner_margin(egui::Margin::symmetric(16.0, 14.0))
        .show(ui, |ui| {
            ui.set_width(ui.available_width());
            ui.label(egui::RichText::new(title).strong().size(15.0).color(TEXT));
            ui.add_space(6.0);
            contents(ui);
        });
    ui.add_space(12.0);
}

fn view_heading(ui: &mut egui::Ui, title: &str, subtitle: &str) {
    ui.label(egui::RichText::new(title).strong().size(26.0).color(TEXT));
    ui.label(egui::RichText::new(subtitle).small().color(MUTED));
}

// ---------------------------------------------------------------------------
// Рисование
// ---------------------------------------------------------------------------

fn draw_logo(painter: &egui::Painter, rect: egui::Rect, color: egui::Color32) {
    let center = rect.center();
    painter.circle_stroke(center, 8.0, egui::Stroke::new(2.0_f32, color));
    painter.circle_filled(center, 1.8, color);
    for dir in [
        egui::vec2(0.0, -1.0),
        egui::vec2(0.0, 1.0),
        egui::vec2(-1.0, 0.0),
        egui::vec2(1.0, 0.0),
    ] {
        painter.line_segment(
            [
                center + dir * 11.0,
                center + dir * (rect.width() * 0.5 - 1.0),
            ],
            egui::Stroke::new(2.0_f32, color),
        );
    }
}

fn draw_icon(painter: &egui::Painter, icon: Icon, rect: egui::Rect, color: egui::Color32) {
    let center = rect.center();

    match icon {
        Icon::Library => {
            // Стопка карточек-пресетов.
            for offset in [
                egui::vec2(-4.0, 0.0),
                egui::vec2(0.0, 0.0),
                egui::vec2(4.0, 0.0),
            ] {
                painter.rect_stroke(
                    egui::Rect::from_center_size(center + offset, egui::vec2(14.0, 18.0)),
                    egui::Rounding::same(3.0),
                    egui::Stroke::new(1.8_f32, color),
                );
            }
        }
        Icon::Designer => {
            painter.line_segment(
                [
                    center + egui::vec2(-9.0, 9.0),
                    center + egui::vec2(7.0, -7.0),
                ],
                egui::Stroke::new(2.2_f32, color),
            );
            painter.line_segment(
                [
                    center + egui::vec2(4.0, -10.0),
                    center + egui::vec2(10.0, -4.0),
                ],
                egui::Stroke::new(2.2_f32, color),
            );
            painter.circle_filled(center + egui::vec2(-9.0, 9.0), 2.2, color);
        }
        Icon::Settings => {
            painter.circle_stroke(center, 6.0, egui::Stroke::new(2.0_f32, color));
            painter.circle_filled(center, 1.8, color);
            for index in 0..8 {
                let angle = index as f32 * std::f32::consts::TAU / 8.0;
                let dir = egui::vec2(angle.cos(), angle.sin());
                painter.line_segment(
                    [center + dir * 8.0, center + dir * 11.0],
                    egui::Stroke::new(2.0_f32, color),
                );
            }
        }
        Icon::Discord => {
            let face = egui::Rect::from_center_size(center, egui::vec2(26.0, 18.0));
            painter.rect_filled(face, egui::Rounding::same(9.0), color);
            painter.circle_filled(center + egui::vec2(-5.0, 0.0), 2.2, RAIL_BG);
            painter.circle_filled(center + egui::vec2(5.0, 0.0), 2.2, RAIL_BG);
        }
    }
}

fn paint_preview_grid(painter: &egui::Painter, rect: egui::Rect) {
    let center = rect.center();
    let ring = egui::Stroke::new(1.0_f32, egui::Color32::from_rgb(37, 40, 46));
    painter.circle_stroke(center, 56.0, ring);
    painter.circle_stroke(center, 112.0, ring);
    painter.line_segment(
        [
            egui::pos2(rect.left() + 10.0, center.y),
            egui::pos2(rect.right() - 10.0, center.y),
        ],
        ring,
    );
    painter.line_segment(
        [
            egui::pos2(center.x, rect.top() + 10.0),
            egui::pos2(center.x, rect.bottom() - 10.0),
        ],
        ring,
    );
}

fn paint_demo_cross(
    painter: &egui::Painter,
    center: egui::Pos2,
    kind: PresetKind,
    thickness: f32,
    gap: f32,
    length: f32,
    color: egui::Color32,
    opacity: u8,
) {
    paint_preset(
        painter,
        center,
        kind,
        thickness,
        gap,
        length,
        color,
        1.0,
        opacity as f32 / 255.0,
    );
}

/// Рисует пресет в превью-карточке библиотеки.
fn paint_library_cross(painter: &egui::Painter, center: egui::Pos2, item: &SavedCrosshair) {
    paint_preset(
        painter,
        center,
        item.kind,
        item.thickness,
        item.gap,
        item.length,
        item.color,
        0.75,
        item.opacity as f32 / 255.0,
    );
}

/// Общая отрисовка пресета: крест, точка или кольцо.
fn paint_preset(
    painter: &egui::Painter,
    center: egui::Pos2,
    kind: PresetKind,
    thickness: f32,
    gap: f32,
    length: f32,
    color: egui::Color32,
    scale: f32,
    alpha: f32,
) {
    let color = color.gamma_multiply(alpha.clamp(0.0, 1.0));
    let stroke = egui::Stroke::new((thickness.max(1.0) * scale).max(1.0), color);
    let gap = gap * scale;
    let length = (length * scale).min(120.0);

    match kind {
        PresetKind::Cross => {
            for dir in [
                egui::vec2(0.0, -1.0),
                egui::vec2(0.0, 1.0),
                egui::vec2(-1.0, 0.0),
                egui::vec2(1.0, 0.0),
            ] {
                painter.line_segment([center + dir * gap, center + dir * (gap + length)], stroke);
            }
        }
        PresetKind::Dot => {
            painter.circle_filled(center, (thickness * 1.6 * scale).max(2.0), color);
            painter.circle_stroke(
                center,
                22.0,
                egui::Stroke::new(1.2_f32, color.gamma_multiply(0.5)),
            );
        }
        PresetKind::Ring => {
            let radius = (length.max(18.0) * scale).clamp(18.0, 40.0);
            painter.circle_stroke(center, radius, stroke);
            painter.circle_filled(center, (thickness * 0.8 * scale).max(1.5), color);
        }
    }
}

// ---------------------------------------------------------------------------
// Тема
// ---------------------------------------------------------------------------

/// Включает тёмный заголовок окна Windows (DWM), чтобы рамка не выбивалась
/// из тёмной темы приложения.
#[cfg(windows)]
fn apply_dark_title_bar(frame: &eframe::Frame) {
    use raw_window_handle::{HasWindowHandle, RawWindowHandle};
    use windows::Win32::Foundation::HWND;
    use windows::Win32::Graphics::Dwm::{DwmSetWindowAttribute, DWMWA_USE_IMMERSIVE_DARK_MODE};

    let Ok(handle) = frame.window_handle() else {
        return;
    };
    let RawWindowHandle::Win32(win32) = handle.as_raw() else {
        return;
    };

    let hwnd = HWND(win32.hwnd.get() as *mut core::ffi::c_void);
    let enabled: i32 = 1;
    let result = unsafe {
        DwmSetWindowAttribute(
            hwnd,
            DWMWA_USE_IMMERSIVE_DARK_MODE,
            &enabled as *const i32 as *const core::ffi::c_void,
            std::mem::size_of::<i32>() as u32,
        )
    };
    if let Err(error) = result {
        eprintln!("[ui] не удалось включить тёмный заголовок окна: {error}");
    }
}

#[cfg(not(windows))]
fn apply_dark_title_bar(_frame: &eframe::Frame) {}

fn configure_style(ctx: &egui::Context) {
    let mut style = (*ctx.style()).clone();
    let mut visuals = egui::Visuals::dark();

    visuals.panel_fill = BG;
    visuals.window_fill = CARD_BG;
    visuals.extreme_bg_color = PREVIEW_BG;
    visuals.faint_bg_color = CARD_BG;
    visuals.hyperlink_color = ACCENT;
    visuals.slider_trailing_fill = true;
    visuals.selection.bg_fill = egui::Color32::from_rgb(0, 116, 74);
    visuals.selection.stroke = egui::Stroke::new(1.0_f32, ACCENT);

    visuals.widgets.inactive.bg_fill = egui::Color32::from_rgb(52, 56, 64);
    visuals.widgets.inactive.weak_bg_fill = CARD_BG;
    visuals.widgets.inactive.fg_stroke = egui::Stroke::new(1.0_f32, TEXT);
    visuals.widgets.inactive.rounding = egui::Rounding::same(7.0);

    visuals.widgets.hovered.bg_fill = egui::Color32::from_rgb(64, 69, 78);
    visuals.widgets.hovered.weak_bg_fill = CARD_HOVER;
    visuals.widgets.hovered.bg_stroke = egui::Stroke::new(1.0_f32, ACCENT_DIM);
    visuals.widgets.hovered.fg_stroke = egui::Stroke::new(1.0_f32, ACCENT);
    visuals.widgets.hovered.rounding = egui::Rounding::same(7.0);

    visuals.widgets.active.bg_fill = ACCENT_DIM;
    visuals.widgets.active.weak_bg_fill = ACCENT_DIM;
    visuals.widgets.active.bg_stroke = egui::Stroke::new(1.0_f32, ACCENT);
    visuals.widgets.active.fg_stroke = egui::Stroke::new(1.5_f32, egui::Color32::WHITE);
    visuals.widgets.active.rounding = egui::Rounding::same(7.0);

    visuals.widgets.open.bg_fill = CARD_HOVER;
    visuals.widgets.open.weak_bg_fill = CARD_HOVER;
    visuals.widgets.open.fg_stroke = egui::Stroke::new(1.0_f32, ACCENT);
    visuals.widgets.open.rounding = egui::Rounding::same(7.0);

    style.visuals = visuals;
    style.spacing.item_spacing = egui::vec2(8.0, 7.0);
    style.spacing.button_padding = egui::vec2(11.0, 5.0);
    style.spacing.slider_width = 210.0;
    style
        .text_styles
        .insert(egui::TextStyle::Heading, egui::FontId::proportional(22.0));
    style
        .text_styles
        .insert(egui::TextStyle::Body, egui::FontId::proportional(13.5));
    style
        .text_styles
        .insert(egui::TextStyle::Small, egui::FontId::proportional(11.0));

    ctx.set_style(style);
}

#[cfg(test)]
mod tests {
    use super::{base64_url_encode, opacity_from_transparency, transparency_from_opacity};

    #[test]
    fn base64_url_matches_known_vectors() {
        assert_eq!(base64_url_encode(b""), "");
        assert_eq!(base64_url_encode(b"f"), "Zg");
        assert_eq!(base64_url_encode(b"fo"), "Zm8");
        assert_eq!(base64_url_encode(b"foo"), "Zm9v");
        assert_eq!(base64_url_encode(b"foob"), "Zm9vYg");
        assert_eq!(base64_url_encode(b"fooba"), "Zm9vYmE");
        assert_eq!(base64_url_encode(b"foobar"), "Zm9vYmFy");
    }

    #[test]
    fn base64_url_encodes_json_without_padding() {
        // Тот же формат, который ожидает decodeCrosshair в share.ts.
        let code = base64_url_encode(br#"{"name":"Neon Fang"}"#);
        assert_eq!(code, "eyJuYW1lIjoiTmVvbiBGYW5nIn0");
        assert!(!code.contains('='));
        assert!(!code.contains('+'));
        assert!(!code.contains('/'));
    }

    #[test]
    fn transparency_converts_to_alpha() {
        assert_eq!(opacity_from_transparency(0.0), 255);
        assert_eq!(opacity_from_transparency(100.0), 0);
        assert_eq!(opacity_from_transparency(50.0), 128);
        // Значения вне диапазона зажимаются, а не дают переполнение.
        assert_eq!(opacity_from_transparency(-20.0), 255);
        assert_eq!(opacity_from_transparency(140.0), 0);
    }

    #[test]
    fn alpha_converts_back_to_transparency() {
        assert_eq!(transparency_from_opacity(255), 0.0);
        assert_eq!(transparency_from_opacity(0), 100.0);
        let half = transparency_from_opacity(128);
        assert!((half - 49.8).abs() < 0.2, "получилось {half}");
    }
}
