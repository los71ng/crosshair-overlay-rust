//! Составная модель прицела и его отрисовка через tiny-skia.
//!
//! Прицел — это набор независимых слоёв (точка, крест, кольцо, уголки) плюс
//! общие параметры: видимость, смещение, поворот и глобальная прозрачность.
//! Слои рисуются в порядке `ring → cross → corners → dot`, поэтому точка
//! всегда оказывается сверху.
//!
//! Все структуры помечены `Copy`: поток оверлея (`overlay.rs`) копирует
//! настройки из общего состояния через `*lock(&shared)`, а менять `overlay.rs`
//! нельзя.

use serde::{Deserialize, Serialize};
use std::sync::{Mutex, MutexGuard};
use tiny_skia::{Color, FillRule, Paint, PathBuilder, Pixmap, Rect, Stroke, Transform};

/// Цвет по умолчанию — красный, полностью непрозрачный.
const RED: [u8; 4] = [255, 0, 0, 255];

/// Настройки слоя «точка».
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct DotCfg {
    /// Радиус точки в пикселях.
    pub radius: f32,
    /// RGBA-цвет (альфа умножается на глобальную `opacity`).
    pub color: [u8; 4],
}

impl Default for DotCfg {
    fn default() -> Self {
        Self {
            radius: 3.0,
            color: RED,
        }
    }
}

/// Настройки слоя «крест».
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct CrossCfg {
    /// Общая толщина всех лучей.
    pub thickness: f32,
    /// Отступ от центра экрана до начала каждого луча.
    pub gap: f32,
    /// Какие лучи рисовать.
    pub top: bool,
    pub bottom: bool,
    pub left: bool,
    pub right: bool,
    /// Длина каждого луча по отдельности.
    pub len_top: f32,
    pub len_bottom: f32,
    pub len_left: f32,
    pub len_right: f32,
    /// RGBA-цвет.
    pub color: [u8; 4],
    /// Скруглять концы лучей (кружок радиусом `thickness / 2` на конце).
    pub round_caps: bool,
}

impl Default for CrossCfg {
    fn default() -> Self {
        Self {
            thickness: 2.0,
            gap: 4.0,
            top: true,
            bottom: true,
            left: true,
            right: true,
            len_top: 20.0,
            len_bottom: 20.0,
            len_left: 20.0,
            len_right: 20.0,
            color: RED,
            round_caps: false,
        }
    }
}

/// Настройки слоя «кольцо».
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct RingCfg {
    /// Радиус окружности.
    pub radius: f32,
    /// Толщина линии обводки.
    pub thickness: f32,
    /// RGBA-цвет.
    pub color: [u8; 4],
}

impl Default for RingCfg {
    fn default() -> Self {
        Self {
            radius: 30.0,
            thickness: 2.0,
            color: RED,
        }
    }
}

/// Настройки слоя «уголки» — четыре скобки из двух коротких отрезков.
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct CornersCfg {
    /// Длина каждого плеча уголка.
    pub length: f32,
    /// Толщина плеч.
    pub thickness: f32,
    /// Отступ уголка от центра по обеим осям.
    pub gap: f32,
    /// RGBA-цвет.
    pub color: [u8; 4],
}

impl Default for CornersCfg {
    fn default() -> Self {
        Self {
            length: 8.0,
            thickness: 2.0,
            gap: 8.0,
            color: RED,
        }
    }
}

/// Полное описание прицела. Сериализуется в `config.json` как есть.
///
/// `#[serde(default)]` на каждом поле нужен для обратной совместимости:
/// старый `config.json` (с полями `size/thickness/gap/color/kind`) читается
/// без ошибок, а недостающие новые поля получают значения по умолчанию.
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct Crosshair {
    #[serde(default = "default_visible")]
    pub visible: bool,
    /// Сдвиг всего прицела от центра экрана.
    #[serde(default)]
    pub offset: (f32, f32),
    /// Поворот вокруг центра прицела в градусах.
    #[serde(default)]
    pub rotation: f32,
    /// Глобальная непрозрачность 0..255.
    #[serde(default = "default_opacity")]
    pub opacity: u8,
    #[serde(default)]
    pub dot: Option<DotCfg>,
    #[serde(default = "default_cross")]
    pub cross: Option<CrossCfg>,
    #[serde(default)]
    pub ring: Option<RingCfg>,
    #[serde(default)]
    pub corners: Option<CornersCfg>,
}

fn default_visible() -> bool {
    true
}

fn default_opacity() -> u8 {
    255
}

fn default_cross() -> Option<CrossCfg> {
    Some(CrossCfg::default())
}

impl Default for Crosshair {
    fn default() -> Self {
        Self {
            visible: true,
            offset: (0.0, 0.0),
            rotation: 0.0,
            opacity: 255,
            dot: None,
            // По умолчанию — аккуратный красный крест 20×2 с отступом 4.
            cross: Some(CrossCfg::default()),
            ring: None,
            corners: None,
        }
    }
}

impl Crosshair {
    /// Рисует все включённые слои по центру `pixmap` (с учётом смещения).
    ///
    /// tiny-skia работает с предумноженным RGBA, поэтому результат можно
    /// отдавать как в egui (`from_rgba_premultiplied`), так и в DIB после
    /// перестановки R/B. Отрицательные координаты допустимы — tiny-skia
    /// сам обрезает всё, что выходит за границы pixmap.
    pub fn draw(&self, pixmap: &mut Pixmap) {
        // Центр прицела = центр pixmap плюс пользовательский сдвиг.
        let cx = pixmap.width() as f32 / 2.0 + finite(self.offset.0);
        let cy = pixmap.height() as f32 / 2.0 + finite(self.offset.1);

        // Вращение вокруг центра прицела. При нулевом угле — единичная
        // матрица, чтобы не гонять лишние вычисления.
        let rotation = finite(self.rotation);
        let transform = if rotation == 0.0 {
            Transform::identity()
        } else {
            Transform::from_rotate_at(rotation, cx, cy)
        };

        let opacity = self.opacity;

        // Порядок слоёв важен: точка рисуется последней и оказывается сверху.
        if let Some(ring) = &self.ring {
            draw_ring(pixmap, ring, opacity, cx, cy, transform);
        }
        if let Some(cross) = &self.cross {
            draw_cross(pixmap, cross, opacity, cx, cy, transform);
        }
        if let Some(corners) = &self.corners {
            draw_corners(pixmap, corners, opacity, cx, cy, transform);
        }
        if let Some(dot) = &self.dot {
            draw_dot(pixmap, dot, opacity, cx, cy, transform);
        }
    }
}

/// Рисует залитую точку.
fn draw_dot(
    pixmap: &mut Pixmap,
    dot: &DotCfg,
    opacity: u8,
    cx: f32,
    cy: f32,
    transform: Transform,
) {
    let radius = sane(dot.radius);
    if radius <= 0.0 {
        return;
    }
    let Some(paint) = paint_with(dot.color, opacity) else {
        return;
    };
    fill_circle(pixmap, &paint, cx, cy, radius, transform);
}

/// Рисует крест: каждый включённый луч — отдельный прямоугольник.
fn draw_cross(
    pixmap: &mut Pixmap,
    cross: &CrossCfg,
    opacity: u8,
    cx: f32,
    cy: f32,
    transform: Transform,
) {
    let thickness = sane(cross.thickness);
    let gap = sane(cross.gap);
    if thickness <= 0.0 {
        return;
    }
    let Some(paint) = paint_with(cross.color, opacity) else {
        return;
    };
    let half = thickness / 2.0;
    let caps = cross.round_caps;

    // Верхний луч: полоса толщиной `thickness` центрирована по `cx`,
    // идёт вверх от `cy - gap` на `len_top`.
    if cross.top {
        let len = sane(cross.len_top);
        fill_rect(
            pixmap,
            &paint,
            cx - half,
            cy - gap - len,
            thickness,
            len,
            transform,
        );
        if caps {
            // Кружок на внешнем (верхнем) конце луча.
            fill_circle(pixmap, &paint, cx, cy - gap - len, half, transform);
        }
    }

    // Нижний луч: начинается сразу под отступом (`cy + gap`) и уходит вниз.
    if cross.bottom {
        let len = sane(cross.len_bottom);
        fill_rect(
            pixmap,
            &paint,
            cx - half,
            cy + gap,
            thickness,
            len,
            transform,
        );
        if caps {
            fill_circle(pixmap, &paint, cx, cy + gap + len, half, transform);
        }
    }

    // Левый луч: полоса толщиной `thickness` центрирована по `cy`,
    // идёт влево от `cx - gap` на `len_left`.
    if cross.left {
        let len = sane(cross.len_left);
        fill_rect(
            pixmap,
            &paint,
            cx - gap - len,
            cy - half,
            len,
            thickness,
            transform,
        );
        if caps {
            fill_circle(pixmap, &paint, cx - gap - len, cy, half, transform);
        }
    }

    // Правый луч: начинается сразу справа от отступа (`cx + gap`).
    if cross.right {
        let len = sane(cross.len_right);
        fill_rect(
            pixmap,
            &paint,
            cx + gap,
            cy - half,
            len,
            thickness,
            transform,
        );
        if caps {
            fill_circle(pixmap, &paint, cx + gap + len, cy, half, transform);
        }
    }
}

/// Рисует кольцо-обводку.
fn draw_ring(
    pixmap: &mut Pixmap,
    ring: &RingCfg,
    opacity: u8,
    cx: f32,
    cy: f32,
    transform: Transform,
) {
    let radius = sane(ring.radius);
    let thickness = sane(ring.thickness);
    if radius <= 0.0 || thickness <= 0.0 {
        return;
    }
    let Some(paint) = paint_with(ring.color, opacity) else {
        return;
    };

    let mut builder = PathBuilder::new();
    builder.push_circle(cx, cy, radius);
    if let Some(path) = builder.finish() {
        let stroke = Stroke {
            width: thickness,
            ..Default::default()
        };
        pixmap.stroke_path(&path, &paint, &stroke, transform, None);
    }
}

/// Рисует четыре уголка-скобки.
///
/// Уголок — это «Г» из двух прямоугольников. Угол каждого уголка отстоит от
/// центра на `gap` по обеим осям. Для левого-верхнего уголка:
/// * горизонтальная полка идёт от `cx - gap - length` до `cx - gap`,
///   по вертикали центрирована на `cy - gap` (то есть `y = cy-gap ± t/2`);
/// * вертикальная полка идёт от `cy - gap - length` до `cy - gap`,
///   по горизонтали центрирована на `cx - gap` (то есть `x = cx-gap ± t/2`).
/// Остальные три уголка — зеркальные отражения по осям X и Y.
fn draw_corners(
    pixmap: &mut Pixmap,
    corners: &CornersCfg,
    opacity: u8,
    cx: f32,
    cy: f32,
    transform: Transform,
) {
    let length = sane(corners.length);
    let thickness = sane(corners.thickness);
    let gap = sane(corners.gap);
    if length <= 0.0 || thickness <= 0.0 {
        return;
    }
    let Some(paint) = paint_with(corners.color, opacity) else {
        return;
    };
    let half = thickness / 2.0;

    // Левый-верхний уголок: угол в точке (cx - gap, cy - gap).
    // Горизонтальная полка уходит влево, вертикальная — вверх.
    fill_rect(
        pixmap,
        &paint,
        cx - gap - length,
        cy - gap - half,
        length,
        thickness,
        transform,
    );
    fill_rect(
        pixmap,
        &paint,
        cx - gap - half,
        cy - gap - length,
        thickness,
        length,
        transform,
    );

    // Правый-верхний уголок: угол в (cx + gap, cy - gap).
    // Горизонтальная полка уходит вправо, вертикальная — вверх.
    fill_rect(
        pixmap,
        &paint,
        cx + gap,
        cy - gap - half,
        length,
        thickness,
        transform,
    );
    fill_rect(
        pixmap,
        &paint,
        cx + gap - half,
        cy - gap - length,
        thickness,
        length,
        transform,
    );

    // Левый-нижний уголок: угол в (cx - gap, cy + gap).
    // Горизонтальная полка уходит влево, вертикальная — вниз.
    fill_rect(
        pixmap,
        &paint,
        cx - gap - length,
        cy + gap - half,
        length,
        thickness,
        transform,
    );
    fill_rect(
        pixmap,
        &paint,
        cx - gap - half,
        cy + gap,
        thickness,
        length,
        transform,
    );

    // Правый-нижний уголок: угол в (cx + gap, cy + gap).
    // Горизонтальная полка уходит вправо, вертикальная — вниз.
    fill_rect(
        pixmap,
        &paint,
        cx + gap,
        cy + gap - half,
        length,
        thickness,
        transform,
    );
    fill_rect(
        pixmap,
        &paint,
        cx + gap - half,
        cy + gap,
        thickness,
        length,
        transform,
    );
}

/// Создаёт кисть с учётом глобальной прозрачности.
///
/// Альфа умножается на `opacity / 255` заранее, а не через `Paint::opacity`,
/// чтобы не получить двойной учёт прозрачности.
fn paint_with(color: [u8; 4], opacity: u8) -> Option<Paint<'static>> {
    // Округление к ближайшему целому при делении на 255.
    let alpha = ((color[3] as u16 * opacity as u16 + 127) / 255) as u8;
    if alpha == 0 {
        return None;
    }

    let mut paint = Paint::default();
    paint.set_color(Color::from_rgba8(color[0], color[1], color[2], alpha));
    paint.anti_alias = true;
    Some(paint)
}

/// Заливает прямоугольник, если он имеет положительные размеры.
///
/// `Rect::from_xywh` возвращает `None` при неположительных ширине/высоте,
/// поэтому отрицательные координаты безопасно отбрасываются.
///
/// Заливаем именно путь, а не `Pixmap::fill_rect`: в tiny-skia 0.11 его
/// AA-быстрый путь срабатывает на `debug_assert` для прямоугольника шириной
/// 1 px, выровненного на полпикселя (типичный крест толщиной 1.0). Заливка
/// путём рисует тот же прямоугольник и корректно сглаживает края.
fn fill_rect(
    pixmap: &mut Pixmap,
    paint: &Paint<'_>,
    x: f32,
    y: f32,
    width: f32,
    height: f32,
    transform: Transform,
) {
    if width <= 0.0 || height <= 0.0 {
        return;
    }
    if let Some(rect) = Rect::from_xywh(x, y, width, height) {
        let path = PathBuilder::from_rect(rect);
        pixmap.fill_path(&path, paint, FillRule::Winding, transform, None);
    }
}

/// Заливает круг.
fn fill_circle(
    pixmap: &mut Pixmap,
    paint: &Paint<'_>,
    cx: f32,
    cy: f32,
    radius: f32,
    transform: Transform,
) {
    if radius <= 0.0 {
        return;
    }
    let mut builder = PathBuilder::new();
    builder.push_circle(cx, cy, radius);
    if let Some(path) = builder.finish() {
        pixmap.fill_path(&path, paint, FillRule::Winding, transform, None);
    }
}

/// Любое конечное число (отрицательные допустимы — это смещения).
fn finite(value: f32) -> f32 {
    if value.is_finite() {
        value
    } else {
        0.0
    }
}

/// Неотрицательное конечное число (длины, радиусы, толщины).
fn sane(value: f32) -> f32 {
    finite(value).max(0.0)
}

/// Блокировка общего состояния с восстановлением после отравления мьютекса.
///
/// Паника в одном потоке не должна ронять оверлей или окно настроек,
/// поэтому «отравленное» состояние используется дальше.
pub fn lock(shared: &Mutex<Crosshair>) -> MutexGuard<'_, Crosshair> {
    match shared.lock() {
        Ok(guard) => guard,
        Err(poisoned) => {
            eprintln!("[state] мьютекс был отравлен — продолжаю с последним состоянием");
            poisoned.into_inner()
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn defaults_are_clean_red_cross() {
        let crosshair = Crosshair::default();

        assert!(crosshair.visible);
        assert_eq!(crosshair.offset, (0.0, 0.0));
        assert_eq!(crosshair.rotation, 0.0);
        assert_eq!(crosshair.opacity, 255);
        assert!(crosshair.dot.is_none());
        assert!(crosshair.ring.is_none());
        assert!(crosshair.corners.is_none());

        let cross = match crosshair.cross {
            Some(cross) => cross,
            None => panic!("по умолчанию крест должен быть включён"),
        };
        assert_eq!(cross.thickness, 2.0);
        assert_eq!(cross.gap, 4.0);
        assert!(cross.top && cross.bottom && cross.left && cross.right);
        assert_eq!(
            (
                cross.len_top,
                cross.len_bottom,
                cross.len_left,
                cross.len_right
            ),
            (20.0, 20.0, 20.0, 20.0)
        );
        assert_eq!(cross.color, RED);
        assert!(!cross.round_caps);
    }

    #[test]
    fn old_config_without_new_fields_is_readable() {
        // Так выглядел config.json прошлой версии — поля kind/size/... лишние,
        // но serde их игнорирует, а новые поля берут значения по умолчанию.
        let json = r#"{
            "size": 20.0,
            "thickness": 2.0,
            "gap": 4.0,
            "color": [255, 0, 0, 255],
            "visible": true,
            "kind": "Cross"
        }"#;

        match serde_json::from_str::<Crosshair>(json) {
            Ok(crosshair) => {
                assert!(crosshair.visible);
                assert_eq!(crosshair.offset, (0.0, 0.0));
                assert_eq!(crosshair.rotation, 0.0);
                assert_eq!(crosshair.opacity, 255);
                let cross = match crosshair.cross {
                    Some(cross) => cross,
                    None => panic!("старый конфиг должен дать крест по умолчанию"),
                };
                assert_eq!(cross.thickness, 2.0);
                assert_eq!(cross.gap, 4.0);
                assert_eq!(
                    (
                        cross.len_top,
                        cross.len_bottom,
                        cross.len_left,
                        cross.len_right
                    ),
                    (20.0, 20.0, 20.0, 20.0)
                );
                assert_eq!(cross.color, RED);
                assert!(crosshair.dot.is_none());
                assert!(crosshair.ring.is_none());
                assert!(crosshair.corners.is_none());
            }
            Err(error) => panic!("старый config.json не разобрался: {error}"),
        }
    }

    #[test]
    fn new_config_roundtrip_keeps_all_fields() {
        let mut crosshair = Crosshair::default();
        crosshair.offset = (12.5, -7.0);
        crosshair.rotation = 45.0;
        crosshair.opacity = 128;
        crosshair.dot = Some(DotCfg::default());
        crosshair.ring = Some(RingCfg::default());
        crosshair.corners = Some(CornersCfg::default());

        let json = match serde_json::to_string(&crosshair) {
            Ok(json) => json,
            Err(error) => panic!("не удалось сериализовать: {error}"),
        };
        match serde_json::from_str::<Crosshair>(&json) {
            Ok(parsed) => assert_eq!(parsed, crosshair),
            Err(error) => panic!("не удалось разобрать JSON: {error}"),
        }
    }

    #[test]
    fn tiny_cross_renders_without_panic() {
        // Минимальные значения из UI: толщина 1.0 и длина лучей 0.5.
        let mut crosshair = Crosshair::default();
        if let Some(cross) = &mut crosshair.cross {
            cross.thickness = 1.0;
            cross.len_top = 0.5;
            cross.len_bottom = 0.5;
            cross.len_left = 0.5;
            cross.len_right = 0.5;
        }

        let mut pixmap = match Pixmap::new(64, 64) {
            Some(pixmap) => pixmap,
            None => panic!("не удалось создать pixmap"),
        };
        crosshair.draw(&mut pixmap);
    }
}
