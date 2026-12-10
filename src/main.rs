// В релизной сборке не показываем консольное окно — это GUI-приложение.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

//! Точка входа: окно настроек (eframe/egui) + отдельный поток оверлея (WinAPI).
//!
//! При закрытии окна настроек `eframe::run_native` возвращает управление,
//! после чего `OverlayHandle` посылает потоку оверлея WM_QUIT и дожидается
//! его завершения — процесс закрывается целиком.

mod config;
mod crosshair;
mod overlay;
mod settings_ui;

use anyhow::Context;
use std::sync::{Arc, Mutex};

fn main() -> anyhow::Result<()> {
    // Важно сделать это до создания окон, чтобы оверлей и egui
    // использовали одинаковые физические пиксели на HiDPI-мониторах.
    enable_dpi_awareness();

    // Загружаем профили (или создаём Default при первом запуске / миграции).
    let config = match config::load_config() {
        Ok(config) => config,
        Err(error) => {
            eprintln!("[config] {error:#} — использую профиль по умолчанию");
            config::AppConfig::default()
        }
    };

    let initial = config.active_crosshair();
    let shared = Arc::new(Mutex::new(initial));
    let (tx, rx) = crossbeam_channel::unbounded();

    let overlay_handle = overlay::spawn(shared.clone(), rx).context("запуск оверлея")?;

    let native_options = eframe::NativeOptions {
        viewport: eframe::egui::ViewportBuilder::default()
            .with_inner_size([1120.0, 740.0])
            // Минимум позволяет проверить раскладку на узких экранах (iPhone 375 px).
            .with_min_inner_size([360.0, 560.0])
            .with_resizable(true)
            .with_title("Crosshair Rust"),
        ..Default::default()
    };

    let result = eframe::run_native(
        "Crosshair Rust",
        native_options,
        Box::new(move |cc| Ok(Box::new(settings_ui::SettingsApp::new(cc, shared, tx)))),
    );

    // Закрываем окно оверлея и корректно останавливаем его поток.
    drop(overlay_handle);

    result.map_err(|error| anyhow::anyhow!("ошибка eframe: {error}"))
}

/// Включает per-monitor DPI awareness v2.
///
/// Если режим уже задан (например, манифестом), ошибка ожидаема — тогда
/// дополнительно пробуем system-DPI awareness, чтобы координаты окна
/// и оверлея совпадали на мониторах с масштабированием.
fn enable_dpi_awareness() {
    use windows::Win32::UI::HiDpi::{
        SetProcessDpiAwareness, SetProcessDpiAwarenessContext,
        DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2, PROCESS_SYSTEM_DPI_AWARE,
    };

    unsafe {
        if let Err(error) =
            SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2)
        {
            // Если контекст уже задан манифестом — ошибка ожидаема. Но если
            // per-monitor v2 недоступен, включаем хотя бы system-DPI awareness:
            // иначе на мониторах с масштабированием окно и оверлей считают
            // координаты в разных единицах и прицел уезжает от центра.
            eprintln!("[dpi] SetProcessDpiAwarenessContext: {error} — пробую system-DPI awareness");
            if let Err(fallback) = SetProcessDpiAwareness(PROCESS_SYSTEM_DPI_AWARE) {
                eprintln!("[dpi] SetProcessDpiAwareness: {fallback}");
            }
        }
    }
}
