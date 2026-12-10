import { type Settings } from "./share";

/**
 * Локальная «библиотека» прицелов в браузере.
 *
 * Массив лежит в localStorage под ключом `savedCrosshairs`.
 */

export const LIBRARY_KEY = "savedCrosshairs";

/** Адрес главной страницы с библиотекой (у приложения нет роутера). */
export const LIBRARY_URL = "/?view=library";

/** Значение query-параметра `view`, включающего MyLibrary. */
export const LIBRARY_VIEW = "library";

/** Сохранённый прицел: настройки плюс уникальный id. */
export interface SavedCrosshair extends Settings {
  id: number;
}

/** Безопасно читает массив прицелов, отбрасывая повреждённые записи. */
export function readSavedCrosshairs(): SavedCrosshair[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(LIBRARY_KEY);
    if (raw === null) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSavedCrosshair) : [];
  } catch {
    // Битый JSON или запрещённый доступ к localStorage.
    return [];
  }
}

/** Записывает массив прицелов обратно в localStorage. */
export function writeSavedCrosshairs(items: SavedCrosshair[]): void {
  window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(items));
}

/**
 * Подбирает свободное имя: при совпадении добавляет «(копия)»,
 * а при повторных совпадениях — «(копия 2)», «(копия 3)» и т.д.
 */
export function uniqueCrosshairName(
  base: string,
  items: { name: string }[],
): string {
  const names = new Set(items.map((item) => item.name));
  if (!names.has(base)) {
    return base;
  }

  const copyName = `${base} (копия)`;
  if (!names.has(copyName)) {
    return copyName;
  }

  let index = 2;
  while (names.has(`${base} (копия ${index})`)) {
    index += 1;
  }
  return `${base} (копия ${index})`;
}

/** Проверяет, что запись из localStorage действительно является прицелом. */
function isSavedCrosshair(value: unknown): value is SavedCrosshair {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "number" &&
    typeof item.name === "string" &&
    typeof item.created === "string" &&
    (item.kind === "cross" || item.kind === "dot" || item.kind === "ring") &&
    typeof item.thickness === "number" &&
    typeof item.gap === "number" &&
    typeof item.length === "number" &&
    typeof item.opacity === "number" &&
    Array.isArray(item.color) &&
    item.color.length === 4 &&
    item.color.every((channel) => typeof channel === "number")
  );
}
