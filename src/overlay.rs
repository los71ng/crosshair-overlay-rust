//! Поток оверлея: прозрачное click-through окно поверх всех окон,
//! которое рисует прицел через GDI layered window + tiny-skia.
//!
//! Схема работы:
//! * основной поток (egui) меняет `Crosshair` и отправляет копию в канал;
//! * поток-«насос» принимает значения из канала и будит поток оверлея
//!   сообщением `WM_APP + 1`;
//! * поток оверлея живёт в стандартном WinAPI message loop, по сигналу
//!   перерисовывает DIB-секцию и вызывает `UpdateLayeredWindow`.

use crate::crosshair::{self, Crosshair};
use anyhow::{anyhow, bail, Context, Result};
use crossbeam_channel::Receiver;
use std::ffi::c_void;
use std::ptr::null_mut;
use std::sync::mpsc::Sender as StdSender;
use std::sync::{Arc, Mutex};
use std::thread::JoinHandle;
use tiny_skia::Pixmap;
use windows::core::PCWSTR;
use windows::Win32::Foundation::{COLORREF, HINSTANCE, HWND, LPARAM, LRESULT, POINT, SIZE, WPARAM};
use windows::Win32::Graphics::Gdi::{
    CreateCompatibleDC, CreateDIBSection, DeleteDC, DeleteObject, GetDC, GetMonitorInfoW,
    MonitorFromPoint, ReleaseDC, SelectObject, AC_SRC_ALPHA, AC_SRC_OVER, BITMAPINFO,
    BITMAPINFOHEADER, BI_RGB, BLENDFUNCTION, DIB_RGB_COLORS, HBITMAP, HBRUSH, HDC, HGDIOBJ,
    MONITORINFO, MONITOR_DEFAULTTOPRIMARY, RGBQUAD,
};
use windows::Win32::System::LibraryLoader::GetModuleHandleW;
use windows::Win32::System::Threading::GetCurrentThreadId;
use windows::Win32::UI::Input::KeyboardAndMouse::{
    RegisterHotKey, UnregisterHotKey, HOT_KEY_MODIFIERS, VK_F8,
};
use windows::Win32::UI::WindowsAndMessaging::{
    CreateWindowExW, DefWindowProcW, DestroyWindow, DispatchMessageW, GetMessageW,
    GetSystemMetrics, GetWindowLongPtrW, LoadCursorW, PostQuitMessage, PostThreadMessageW,
    RegisterClassW, SetWindowLongPtrW, SetWindowPos, ShowWindow, TranslateMessage,
    UnregisterClassW, UpdateLayeredWindow, GWLP_USERDATA, HICON, HWND_TOPMOST, IDC_ARROW, MSG,
    SM_CXSCREEN, SM_CYSCREEN, SWP_NOACTIVATE, SWP_NOMOVE, SWP_NOSIZE, SW_HIDE, SW_SHOW, ULW_ALPHA,
    WM_APP, WM_DESTROY, WM_DISPLAYCHANGE, WM_HOTKEY, WM_QUIT, WNDCLASSW, WNDCLASS_STYLES,
    WS_EX_LAYERED, WS_EX_NOACTIVATE, WS_EX_TOOLWINDOW, WS_EX_TOPMOST, WS_EX_TRANSPARENT, WS_POPUP,
};

const CLASS_NAME: &str = "CrosshairOverlayWindowClass";
const WINDOW_TITLE: &str = "Crosshair Overlay";
const HOTKEY_ID: i32 = 1;
/// Сигнал «настройки изменились, перерисуйся».
const WM_REFRESH: u32 = WM_APP + 1;

/// Прямоугольник монитора в физических пикселях.
///
/// Хранит не только размер, но и положение: оверлей может занимать не только
/// виртуальное начало координат, если основной монитор нестандартно расположен
/// или включено масштабирование.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct ScreenRect {
    left: i32,
    top: i32,
    width: i32,
    height: i32,
}

impl ScreenRect {
    /// Актуальный прямоугольник основного монитора.
    ///
    /// `GetMonitorInfoW` в отличие от `GetSystemMetrics(SM_CXSCREEN)` отдаёт
    /// реальные координаты и размер монитора в виртуальном рабочем столе,
    /// поэтому крест остаётся в центре и после смены разрешения на кастомное.
    fn primary() -> Result<Self> {
        unsafe {
            let monitor = MonitorFromPoint(POINT { x: 0, y: 0 }, MONITOR_DEFAULTTOPRIMARY);
            if monitor.is_invalid() {
                bail!("MonitorFromPoint: {}", std::io::Error::last_os_error());
            }

            let mut info = MONITORINFO {
                cbSize: std::mem::size_of::<MONITORINFO>() as u32,
                ..Default::default()
            };
            if !GetMonitorInfoW(monitor, &mut info).as_bool() {
                bail!("GetMonitorInfoW: {}", std::io::Error::last_os_error());
            }

            let rect = info.rcMonitor;
            let width = rect.right - rect.left;
            let height = rect.bottom - rect.top;
            if width <= 0 || height <= 0 {
                bail!("некорректный размер монитора: {width}x{height}");
            }

            Ok(Self {
                left: rect.left,
                top: rect.top,
                width,
                height,
            })
        }
    }

    /// Запасной путь через `GetSystemMetrics`, если монитор не определился.
    fn fallback() -> Option<Self> {
        unsafe {
            let width = GetSystemMetrics(SM_CXSCREEN);
            let height = GetSystemMetrics(SM_CYSCREEN);
            if width > 0 && height > 0 {
                Some(Self {
                    left: 0,
                    top: 0,
                    width,
                    height,
                })
            } else {
                None
            }
        }
    }
}

/// RAII-обёртка над HWND: при уничтожении снимает userdata и закрывает окно.
struct WindowHandle(HWND);

impl WindowHandle {
    fn create(
        instance: HINSTANCE,
        class_name: &[u16],
        title: &[u16],
        x: i32,
        y: i32,
        width: i32,
        height: i32,
    ) -> Result<Self> {
        // Создаём невидимое окно; показываем его только после первой отрисовки,
        // чтобы не мигнуть чёрным прямоугольником.
        let hwnd = unsafe {
            CreateWindowExW(
                WS_EX_LAYERED
                    | WS_EX_TRANSPARENT
                    | WS_EX_TOPMOST
                    | WS_EX_TOOLWINDOW
                    | WS_EX_NOACTIVATE,
                PCWSTR(class_name.as_ptr()),
                PCWSTR(title.as_ptr()),
                WS_POPUP,
                x,
                y,
                width,
                height,
                None,
                None,
                instance,
                None,
            )
        }
        .context("CreateWindowExW")?;

        Ok(Self(hwnd))
    }
}

impl Drop for WindowHandle {
    fn drop(&mut self) {
        unsafe {
            // Сначала обнуляем userdata, чтобы WM_DESTROY не обратился
            // к уже освобождённому состоянию.
            SetWindowLongPtrW(self.0, GWLP_USERDATA, 0);
            if let Err(error) = DestroyWindow(self.0) {
                eprintln!("[overlay] DestroyWindow: {error}");
            }
        }
    }
}

/// RAII-обёртка регистрации класса окна.
struct ClassRegistration {
    name: Vec<u16>,
    instance: HINSTANCE,
}

impl ClassRegistration {
    fn register(instance: HINSTANCE, class_name: &str) -> Result<Self> {
        let name = wide(class_name);
        let window_class = WNDCLASSW {
            style: WNDCLASS_STYLES(0),
            lpfnWndProc: Some(window_proc),
            cbClsExtra: 0,
            cbWndExtra: 0,
            hInstance: instance,
            hIcon: HICON::default(),
            hCursor: unsafe { LoadCursorW(None, IDC_ARROW) }.unwrap_or_default(),
            hbrBackground: HBRUSH::default(),
            lpszMenuName: PCWSTR::null(),
            lpszClassName: PCWSTR(name.as_ptr()),
        };

        let atom = unsafe { RegisterClassW(&window_class) };
        if atom == 0 {
            bail!("RegisterClassW: {}", std::io::Error::last_os_error());
        }

        Ok(Self { name, instance })
    }
}

impl Drop for ClassRegistration {
    fn drop(&mut self) {
        unsafe {
            if let Err(error) = UnregisterClassW(PCWSTR(self.name.as_ptr()), self.instance) {
                eprintln!("[overlay] UnregisterClassW: {error}");
            }
        }
    }
}

/// RAII-обёртка глобальной горячей клавиши F8.
struct HotkeyGuard;

impl HotkeyGuard {
    fn register() -> Result<Self> {
        unsafe { RegisterHotKey(None, HOTKEY_ID, HOT_KEY_MODIFIERS(0), VK_F8.0 as u32) }
            .context("RegisterHotKey(VK_F8)")?;
        Ok(Self)
    }
}

impl Drop for HotkeyGuard {
    fn drop(&mut self) {
        unsafe {
            if let Err(error) = UnregisterHotKey(None, HOTKEY_ID) {
                eprintln!("[overlay] UnregisterHotKey: {error}");
            }
        }
    }
}

/// GDI-ресурсы оверлея: экранный DC, совместимый DC, DIB-секция и её буфер.
struct GdiResources {
    screen_dc: HDC,
    mem_dc: HDC,
    bitmap: HBITMAP,
    old_bitmap: HGDIOBJ,
    bits: *mut u8,
    width: u32,
    height: u32,
}

impl GdiResources {
    /// Создаёт DIB-секцию размером ровно с монитор.
    fn new(width: i32, height: i32) -> Result<Self> {
        unsafe {
            // Экранный DC нужен как база для совместимого DC.
            let screen_dc = GetDC(None);
            if screen_dc.is_invalid() {
                bail!("GetDC(None): {}", std::io::Error::last_os_error());
            }

            let mem_dc = CreateCompatibleDC(screen_dc);
            if mem_dc.is_invalid() {
                let _ = ReleaseDC(None, screen_dc);
                bail!("CreateCompatibleDC: {}", std::io::Error::last_os_error());
            }

            // 32-битная top-down DIB-секция: отрицательная высота означает,
            // что первая строка буфера соответствует верхней строке экрана.
            let bitmap_info = BITMAPINFO {
                bmiHeader: BITMAPINFOHEADER {
                    biSize: std::mem::size_of::<BITMAPINFOHEADER>() as u32,
                    biWidth: width,
                    biHeight: -height,
                    biPlanes: 1,
                    biBitCount: 32,
                    biCompression: BI_RGB.0,
                    biSizeImage: 0,
                    biXPelsPerMeter: 0,
                    biYPelsPerMeter: 0,
                    biClrUsed: 0,
                    biClrImportant: 0,
                },
                bmiColors: [RGBQUAD::default()],
            };

            let mut bits: *mut c_void = null_mut();
            let bitmap =
                match CreateDIBSection(mem_dc, &bitmap_info, DIB_RGB_COLORS, &mut bits, None, 0) {
                    Ok(bitmap) => bitmap,
                    Err(error) => {
                        let _ = DeleteDC(mem_dc);
                        let _ = ReleaseDC(None, screen_dc);
                        return Err(error).context("CreateDIBSection");
                    }
                };

            if bits.is_null() {
                let _ = DeleteObject(HGDIOBJ(bitmap.0));
                let _ = DeleteDC(mem_dc);
                let _ = ReleaseDC(None, screen_dc);
                bail!("CreateDIBSection вернул нулевой указатель на пиксели");
            }

            let old_bitmap = SelectObject(mem_dc, HGDIOBJ(bitmap.0));

            Ok(Self {
                screen_dc,
                mem_dc,
                bitmap,
                old_bitmap,
                bits: bits as *mut u8,
                width: width as u32,
                height: height as u32,
            })
        }
    }
}

impl Drop for GdiResources {
    fn drop(&mut self) {
        unsafe {
            // Вернуть старый объект в DC перед удалением bitmap.
            if !self.old_bitmap.is_invalid() {
                SelectObject(self.mem_dc, self.old_bitmap);
            }
            if !self.bitmap.is_invalid() {
                let _ = DeleteObject(HGDIOBJ(self.bitmap.0));
            }
            if !self.mem_dc.is_invalid() {
                let _ = DeleteDC(self.mem_dc);
            }
            if !self.screen_dc.is_invalid() {
                let _ = ReleaseDC(None, self.screen_dc);
            }
        }
    }
}

/// Состояние, доступное из оконной процедуры через GWLP_USERDATA.
struct OverlayState {
    hwnd: HWND,
    gdi: GdiResources,
    shared: Arc<Mutex<Crosshair>>,
    current: Crosshair,
    /// Переиспользуемый pixmap размером с экран (чтобы не аллоцировать
    /// десятки мегабайт на каждое движение ползунка).
    pixmap: Pixmap,
    /// Левый верхний угол монитора в координатах виртуального рабочего стола.
    origin: POINT,
}

impl OverlayState {
    fn new(hwnd: HWND, shared: Arc<Mutex<Crosshair>>, screen: ScreenRect) -> Result<Self> {
        let gdi = GdiResources::new(screen.width, screen.height)?;
        let current = *crosshair::lock(&shared);
        let pixmap = new_pixmap(screen.width, screen.height)?;

        Ok(Self {
            hwnd,
            gdi,
            shared,
            current,
            pixmap,
            origin: POINT {
                x: screen.left,
                y: screen.top,
            },
        })
    }

    /// Проверяет, совпадает ли буфер оверлея с текущим монитором.
    ///
    /// Если разрешение сменилось (например, игра включила кастомный режим),
    /// пересоздаёт DIB и pixmap под новый размер, иначе крест оказался бы
    /// смещён от центра экрана.
    fn ensure_screen(&mut self) -> Result<()> {
        let screen = match ScreenRect::primary() {
            Ok(screen) => screen,
            Err(error) => {
                eprintln!("[overlay] не удалось определить размер монитора: {error:#}");
                return Ok(());
            }
        };

        if screen.width as u32 == self.gdi.width
            && screen.height as u32 == self.gdi.height
            && screen.left == self.origin.x
            && screen.top == self.origin.y
        {
            return Ok(());
        }

        self.apply_screen(screen)
    }

    /// Пересоздаёт GDI-ресурсы и pixmap под новый прямоугольник монитора.
    fn apply_screen(&mut self, screen: ScreenRect) -> Result<()> {
        // Сначала создаём новые ресурсы: при ошибке старые остаются рабочими.
        let gdi = GdiResources::new(screen.width, screen.height)?;
        let pixmap = new_pixmap(screen.width, screen.height)?;

        self.gdi = gdi;
        self.pixmap = pixmap;
        self.origin = POINT {
            x: screen.left,
            y: screen.top,
        };

        unsafe {
            if let Err(error) = SetWindowPos(
                self.hwnd,
                HWND_TOPMOST,
                screen.left,
                screen.top,
                screen.width,
                screen.height,
                SWP_NOACTIVATE,
            ) {
                eprintln!("[overlay] SetWindowPos(размер монитора): {error}");
            }
        }

        Ok(())
    }

    /// Забирает актуальные настройки из общего состояния.
    fn sync_from_shared(&mut self) {
        self.current = *crosshair::lock(&self.shared);
    }

    /// Синхронизация + применение видимости и перерисовка.
    fn refresh(&mut self) -> Result<()> {
        self.sync_from_shared();
        self.apply_visibility()
    }

    /// Показывает/скрывает окно и при необходимости перерисовывает содержимое.
    fn apply_visibility(&mut self) -> Result<()> {
        // Разрешение или ориентация могли измениться, пока оверлей был скрыт:
        // подгоняем буфер под актуальный монитор перед отрисовкой.
        if let Err(error) = self.ensure_screen() {
            eprintln!("[overlay] обновление размера экрана: {error:#}");
        }

        unsafe {
            if self.current.visible {
                // Сначала обновляем содержимое, потом показываем — без мигания.
                self.redraw()?;
                let _ = ShowWindow(self.hwnd, SW_SHOW);
                if let Err(error) = SetWindowPos(
                    self.hwnd,
                    HWND_TOPMOST,
                    0,
                    0,
                    0,
                    0,
                    SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE,
                ) {
                    eprintln!("[overlay] SetWindowPos(TOPMOST): {error}");
                }
            } else {
                let _ = ShowWindow(self.hwnd, SW_HIDE);
            }
        }
        Ok(())
    }

    /// Переключает видимость по F8 и сохраняет флаг в общее состояние,
    /// чтобы галочка в окне настроек оставалась актуальной.
    fn toggle_visibility(&mut self) {
        let visible = {
            let mut shared = crosshair::lock(&self.shared);
            shared.visible = !shared.visible;
            shared.visible
        };
        self.current.visible = visible;
        if let Err(error) = self.apply_visibility() {
            eprintln!("[overlay] переключение видимости: {error:#}");
        }
    }

    /// Рисует прицел в pixmap и переносит пиксели в DIB-буфер (RGBA -> BGRA).
    fn redraw(&mut self) -> Result<()> {
        // Полностью очищаем pixmap в прозрачный цвет перед новой отрисовкой.
        self.pixmap.data_mut().fill(0);
        self.current.draw(&mut self.pixmap);

        let source = self.pixmap.data();
        // SAFETY: буфер DIB имеет ровно width * height * 4 байт и жив,
        // пока жива GdiResources.
        let destination = unsafe { std::slice::from_raw_parts_mut(self.gdi.bits, source.len()) };

        // tiny-skia отдаёт предумноженные RGBA, а layered window ждёт
        // предумноженные BGRA — меняем местами красный и синий каналы.
        for (dst, src) in destination.chunks_exact_mut(4).zip(source.chunks_exact(4)) {
            dst[0] = src[2];
            dst[1] = src[1];
            dst[2] = src[0];
            dst[3] = src[3];
        }

        self.update_layered()
    }

    /// Отправляет DIB-секцию в оконный менеджер с попиксельной альфой.
    fn update_layered(&self) -> Result<()> {
        unsafe {
            let screen_dc = GetDC(None);
            if screen_dc.is_invalid() {
                bail!("GetDC(None): {}", std::io::Error::last_os_error());
            }

            let blend = BLENDFUNCTION {
                BlendOp: AC_SRC_OVER as u8,
                BlendFlags: 0,
                SourceConstantAlpha: 255,
                AlphaFormat: AC_SRC_ALPHA as u8,
            };
            let size = SIZE {
                cx: self.gdi.width as i32,
                cy: self.gdi.height as i32,
            };
            let source_point = POINT { x: 0, y: 0 };
            // Позиция окна = угол монитора, а не всегда (0, 0).
            let destination_point = self.origin;

            let result = UpdateLayeredWindow(
                self.hwnd,
                screen_dc,
                Some(&destination_point),
                Some(&size),
                self.gdi.mem_dc,
                Some(&source_point),
                COLORREF(0),
                Some(&blend),
                ULW_ALPHA,
            );

            let _ = ReleaseDC(None, screen_dc);
            result.map_err(|error| anyhow!("UpdateLayeredWindow: {error}"))
        }
    }
}

/// Оконная процедура: обрабатывает F8, сигнал обновления и завершение.
unsafe extern "system" fn window_proc(
    hwnd: HWND,
    msg: u32,
    wparam: WPARAM,
    lparam: LPARAM,
) -> LRESULT {
    match msg {
        WM_HOTKEY if wparam.0 as i32 == HOTKEY_ID => {
            let state = GetWindowLongPtrW(hwnd, GWLP_USERDATA) as *mut OverlayState;
            if !state.is_null() {
                (*state).toggle_visibility();
            }
            LRESULT(0)
        }
        msg if msg == WM_REFRESH => {
            let state = GetWindowLongPtrW(hwnd, GWLP_USERDATA) as *mut OverlayState;
            if !state.is_null() {
                if let Err(error) = (*state).refresh() {
                    eprintln!("[overlay] обновление: {error:#}");
                }
            }
            LRESULT(0)
        }
        WM_DISPLAYCHANGE => {
            // Игра или пользователь сменили разрешение экрана (в том числе на
            // кастомное). Пересоздаём буфер, чтобы прицел снова был в центре.
            let state = GetWindowLongPtrW(hwnd, GWLP_USERDATA) as *mut OverlayState;
            if !state.is_null() {
                if let Err(error) = (*state).refresh() {
                    eprintln!("[overlay] смена разрешения: {error:#}");
                }
            }
            LRESULT(0)
        }
        WM_DESTROY => {
            PostQuitMessage(0);
            LRESULT(0)
        }
        _ => DefWindowProcW(hwnd, msg, wparam, lparam),
    }
}

/// Всё, что должно жить, пока крутится message loop.
struct OverlaySetup {
    // Порядок полей = порядок уничтожения: окно закрывается раньше
    // GDI-ресурсов, а userdata обнуляется в Drop у WindowHandle.
    _window: WindowHandle,
    _class: ClassRegistration,
    _hotkey: HotkeyGuard,
    state: Box<OverlayState>,
}

/// Публичный дескриптор потока оверлея. При уничтожении посылает WM_QUIT
/// и дожидается завершения потока.
pub struct OverlayHandle {
    thread: Option<JoinHandle<()>>,
    thread_id: u32,
}

impl Drop for OverlayHandle {
    fn drop(&mut self) {
        unsafe {
            if let Err(error) = PostThreadMessageW(self.thread_id, WM_QUIT, WPARAM(0), LPARAM(0)) {
                eprintln!("[overlay] PostThreadMessageW(WM_QUIT): {error}");
            }
        }

        if let Some(thread) = self.thread.take() {
            if thread.join().is_err() {
                eprintln!("[overlay] поток завершился с паникой");
            }
        }
    }
}

/// Запускает поток оверлея и ждёт, пока он инициализируется.
pub fn spawn(
    shared: Arc<Mutex<Crosshair>>,
    receiver: Receiver<Crosshair>,
) -> Result<OverlayHandle> {
    let (ready_tx, ready_rx) = std::sync::mpsc::channel::<std::result::Result<u32, String>>();

    let thread = std::thread::Builder::new()
        .name("crosshair-overlay".into())
        .spawn(move || {
            if let Err(error) = run_overlay(shared, receiver, &ready_tx) {
                eprintln!("[overlay] поток завершился с ошибкой: {error:#}");
            }
        })
        .context("не удалось создать поток оверлея")?;

    let thread_id = match ready_rx.recv() {
        Ok(Ok(thread_id)) => thread_id,
        Ok(Err(message)) => {
            let _ = thread.join();
            bail!("{message}");
        }
        Err(_) => {
            let _ = thread.join();
            bail!("поток оверлея завершился до инициализации");
        }
    };

    Ok(OverlayHandle {
        thread: Some(thread),
        thread_id,
    })
}

/// Тело потока оверлея.
fn run_overlay(
    shared: Arc<Mutex<Crosshair>>,
    receiver: Receiver<Crosshair>,
    ready: &StdSender<std::result::Result<u32, String>>,
) -> Result<()> {
    let mut setup = match setup_overlay(shared, receiver, ready) {
        Ok(setup) => setup,
        Err(error) => {
            let _ = ready.send(Err(format!("{error:#}")));
            return Err(error);
        }
    };

    // Стандартный цикл сообщений потока.
    let mut message = MSG::default();
    loop {
        let result = unsafe { GetMessageW(&mut message, None, 0, 0) };
        match result.0 {
            0 => break, // WM_QUIT
            -1 => {
                eprintln!("[overlay] GetMessageW: {}", std::io::Error::last_os_error());
                break;
            }
            _ => {
                // Сообщения, отправленные через PostThreadMessageW (F8 и
                // сигнал обновления), имеют hwnd = NULL и не попадают в
                // window_proc — обрабатываем их прямо здесь.
                if message.message == WM_HOTKEY && message.wParam.0 as i32 == HOTKEY_ID {
                    setup.state.toggle_visibility();
                } else if message.message == WM_REFRESH {
                    if let Err(error) = setup.state.refresh() {
                        eprintln!("[overlay] обновление: {error:#}");
                    }
                } else {
                    unsafe {
                        let _ = TranslateMessage(&message);
                        let _ = DispatchMessageW(&message);
                    }
                }
            }
        }
    }

    Ok(())
}

/// Создаёт окно, GDI-ресурсы, горячую клавишу и поток-насос канала.
fn setup_overlay(
    shared: Arc<Mutex<Crosshair>>,
    receiver: Receiver<Crosshair>,
    ready: &StdSender<std::result::Result<u32, String>>,
) -> Result<OverlaySetup> {
    unsafe {
        let module = GetModuleHandleW(None).context("GetModuleHandleW")?;
        let instance = HINSTANCE(module.0);

        let class_name = wide(CLASS_NAME);
        let title = wide(WINDOW_TITLE);

        let class = ClassRegistration::register(instance, CLASS_NAME)?;

        // Размер и положение основного монитора. Если WinAPI не отдал данные,
        // откатываемся на старый способ через GetSystemMetrics.
        let screen = match ScreenRect::primary() {
            Ok(screen) => screen,
            Err(error) => {
                eprintln!("[overlay] {error:#} — использую GetSystemMetrics");
                ScreenRect::fallback()
                    .ok_or_else(|| anyhow!("не удалось определить размер экрана"))?
            }
        };

        let window = WindowHandle::create(
            instance,
            &class_name,
            &title,
            screen.left,
            screen.top,
            screen.width,
            screen.height,
        )?;

        let mut state = Box::new(OverlayState::new(window.0, shared.clone(), screen)?);

        // Кладём указатель на состояние в userdata окна — его читает window_proc.
        SetWindowLongPtrW(
            window.0,
            GWLP_USERDATA,
            (&mut *state) as *mut OverlayState as isize,
        );

        let hotkey = HotkeyGuard::register()?;

        // Первичная отрисовка до старта message loop.
        state.refresh()?;

        let thread_id = GetCurrentThreadId();
        spawn_pump(shared, receiver, thread_id)?;

        // Сообщаем основному потоку, что оверлей готов.
        let _ = ready.send(Ok(thread_id));

        Ok(OverlaySetup {
            _window: window,
            _class: class,
            _hotkey: hotkey,
            state,
        })
    }
}

/// Поток, который перекладывает настройки из канала в общее состояние
/// и будит message loop сообщением WM_REFRESH.
fn spawn_pump(
    shared: Arc<Mutex<Crosshair>>,
    receiver: Receiver<Crosshair>,
    overlay_thread_id: u32,
) -> Result<()> {
    std::thread::Builder::new()
        .name("crosshair-pump".into())
        .spawn(move || {
            while let Ok(next) = receiver.recv() {
                *crosshair::lock(&shared) = next;
                let posted = unsafe {
                    PostThreadMessageW(overlay_thread_id, WM_REFRESH, WPARAM(0), LPARAM(0))
                };
                if let Err(error) = posted {
                    eprintln!("[overlay] PostThreadMessageW(WM_REFRESH): {error}");
                    break;
                }
            }
        })
        .context("не удалось создать поток-насос канала")?;
    Ok(())
}

/// Создаёт pixmap ровно по размеру монитора.
fn new_pixmap(width: i32, height: i32) -> Result<Pixmap> {
    Pixmap::new(width as u32, height as u32)
        .ok_or_else(|| anyhow!("Pixmap::new({width}x{height}) вернул None"))
}

/// Преобразует Rust-строку в нуль-терминированную UTF-16.
fn wide(value: &str) -> Vec<u16> {
    value.encode_utf16().chain(std::iter::once(0)).collect()
}
