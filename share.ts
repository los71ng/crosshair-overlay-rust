/**
 * Утилиты для обмена настройками прицела через строку (URL, буфер обмена).
 *
 * Формат строки: URL-safe base64 от UTF-8 JSON.
 * Подходит для передачи пресета без раскрытия структуры в адресной строке.
 */

/** Тип прицела — совпадает с `PresetKind` в приложении. */
export type CrosshairKind = "cross" | "dot" | "ring";

/** Цвет в формате RGBA, каждый компонент 0..255. */
export type Rgba = [number, number, number, number];

/** Настройки прицела — соответствует `SavedCrosshair`. */
export interface Settings {
  name: string;
  created: string;
  kind: CrosshairKind;
  thickness: number;
  gap: number;
  length: number;
  color: Rgba;
  /** Непрозрачность 0..255 (255 — полностью видимый). */
  opacity: number;
}

/**
 * Сериализует настройки в JSON и кодирует в URL-safe base64.
 *
 * `btoa` работает с latin1, поэтому строку сначала переводим в UTF-8
 * через `encodeURIComponent` + `unescape`. Символы `+`, `/` и `=`
 * заменяются на URL-безопасные аналоги.
 */
export function encodeCrosshair(settings: Settings): string {
  const json = JSON.stringify(settings);
  const base64 = btoa(unescape(encodeURIComponent(json)));
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Декодирует строку, полученную из {@link encodeCrosshair}.
 *
 * Возвращает `null`, если строка повреждена, не является base64
 * или внутри нет валидных настроек прицела.
 */
export function decodeCrosshair(base64: string): Settings | null {
  try {
    // Возвращаем стандартный алфавит base64 и отбрасываем пробелы.
    const normalized = base64.trim().replace(/-/g, "+").replace(/_/g, "/");
    if (normalized.length === 0) {
      return null;
    }

    // Восстанавливаем паддинг, убранный при кодировании.
    const padded = normalized.padEnd(
      Math.ceil(normalized.length / 4) * 4,
      "=",
    );
    const json = decodeURIComponent(escape(atob(padded)));
    const parsed: unknown = JSON.parse(json);
    return isSettings(parsed) ? parsed : null;
  } catch {
    // Битая base64, невалидный UTF-8 или JSON — считаем строку некорректной.
    return null;
  }
}

/** Проверяет, что распарсенный JSON действительно похож на `Settings`. */
function isSettings(value: unknown): value is Settings {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const settings = value as Record<string, unknown>;
  return (
    typeof settings.name === "string" &&
    typeof settings.created === "string" &&
    (settings.kind === "cross" ||
      settings.kind === "dot" ||
      settings.kind === "ring") &&
    typeof settings.thickness === "number" &&
    typeof settings.gap === "number" &&
    typeof settings.length === "number" &&
    typeof settings.opacity === "number" &&
    Array.isArray(settings.color) &&
    settings.color.length === 4 &&
    settings.color.every((channel) => typeof channel === "number")
  );
}
