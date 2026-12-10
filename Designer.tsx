import { useState, type CSSProperties, type ReactNode } from "react";
import {
  encodeCrosshair,
  type CrosshairKind,
  type Rgba,
  type Settings,
} from "./share";
import CrosshairPreview from "./CrosshairPreview";
import Toast from "./Toast";

/**
 * Веб-компонент Designer: настройка прицела и шаринг ссылкой.
 *
 * Кнопка Share кодирует текущие настройки через `encodeCrosshair`,
 * собирает ссылку вида `${origin}?d=...` и копирует её в буфер обмена.
 */

const ACCENT = "#00FF7F";
const BG = "#1A1A1A";
const CARD = "#2A2A2A";
const BORDER = "#3A3A3A";
const TEXT = "#E6E8EB";
const MUTED = "#8A8F98";

const KINDS: { value: CrosshairKind; label: string }[] = [
  { value: "cross", label: "Крест" },
  { value: "dot", label: "Точка" },
  { value: "ring", label: "Круг" },
];

const DEFAULT_SETTINGS: Settings = {
  name: "Neon Fang",
  created: "09.12.2026",
  kind: "cross",
  thickness: 2,
  gap: 6,
  length: 42,
  color: [0, 255, 127, 255],
  opacity: 255,
};

/** Компонент Designer. */
export default function Designer() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [toast, setToast] = useState<string | null>(null);

  /** Обновляет одно поле настроек. */
  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  /** Кодирует текущие настройки и копирует ссылку в буфер обмена. */
  async function handleShare() {
    // 1. Текущие настройки прицела → URL-safe base64.
    const code = encodeCrosshair(settings);
    // 2. Ссылка на этот же origin с параметром ?d=.
    const url = `${window.location.origin}?d=${code}`;

    // 3. Clipboard API есть не везде: без HTTPS (или в старом браузере)
    //    navigator.clipboard недоступен — предлагаем скопировать вручную.
    if (!navigator.clipboard?.writeText) {
      window.prompt("Скопируйте ссылку:", url);
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      // 4. Наш общий Toast с анимацией и зелёной галочкой.
      setToast("Ссылка скопирована!");
    } catch {
      // Браузер может запретить запись без разрешения — тот же fallback.
      window.prompt("Скопируйте ссылку:", url);
    }
  }

  const transparency = Math.round((1 - settings.opacity / 255) * 100);

  return (
    <section
      style={{
        background: BG,
        color: TEXT,
        borderRadius: 16,
        padding: 20,
        fontFamily:
          "Inter, Segoe UI, system-ui, -apple-system, sans-serif",
        maxWidth: 720,
        margin: "0 auto",
      }}
    >
      <header style={{ marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Designer</h2>
        <p style={{ margin: "4px 0 0", color: MUTED, fontSize: 13 }}>
          Настройте прицел и поделитесь им ссылкой.
        </p>
      </header>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        {/* Живое превью прицела. */}
        <div
          style={{
            flex: "1 1 240px",
            background: CARD,
            border: `1px solid ${BORDER}`,
            borderRadius: 14,
            padding: 16,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <CrosshairPreview settings={settings} size={220} />
        </div>

        {/* Панель параметров. */}
        <div style={{ flex: "1 1 280px", minWidth: 240 }}>
          <Field label="Название">
            <input
              value={settings.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="Например, Neon Fang"
              style={inputStyle}
            />
          </Field>

          <Field label="Тип">
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {KINDS.map(({ value, label }) => {
                const selected = settings.kind === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => update("kind", value)}
                    style={{
                      ...buttonStyle,
                      color: selected ? ACCENT : TEXT,
                      borderColor: selected ? ACCENT : BORDER,
                      background: selected ? "rgba(0,255,127,0.12)" : CARD,
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label={`Толщина · ${settings.thickness.toFixed(1)}`}>
            <input
              type="range"
              min={1}
              max={20}
              step={0.5}
              value={settings.thickness}
              onChange={(event) =>
                update("thickness", Number(event.target.value))
              }
              style={rangeStyle}
            />
          </Field>

          <Field label={`Отступ от центра · ${settings.gap.toFixed(1)}`}>
            <input
              type="range"
              min={0}
              max={40}
              step={0.5}
              value={settings.gap}
              onChange={(event) => update("gap", Number(event.target.value))}
              style={rangeStyle}
            />
          </Field>

          <Field label={`Длина лучей · ${settings.length.toFixed(1)}`}>
            <input
              type="range"
              min={0}
              max={120}
              step={0.5}
              value={settings.length}
              onChange={(event) =>
                update("length", Number(event.target.value))
              }
              style={rangeStyle}
            />
          </Field>

          <Field label="Цвет">
            <input
              type="color"
              value={rgbaToHex(settings.color)}
              onChange={(event) =>
                update("color", hexToRgba(event.target.value))
              }
              style={{
                width: 48,
                height: 32,
                padding: 0,
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                background: CARD,
                cursor: "pointer",
              }}
            />
          </Field>

          <Field label={`Прозрачность · ${transparency}%`}>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={transparency}
              onChange={(event) =>
                update(
                  "opacity",
                  Math.round((1 - Number(event.target.value) / 100) * 255),
                )
              }
              style={rangeStyle}
            />
          </Field>

          <button
            type="button"
            onClick={handleShare}
            style={{
              ...buttonStyle,
              marginTop: 8,
              width: "100%",
              minHeight: 40,
              color: "#07160D",
              background: ACCENT,
              borderColor: ACCENT,
              fontWeight: 600,
            }}
          >
            Share
          </button>
        </div>
      </div>

      {toast !== null && (
        <Toast message={toast} onClose={() => setToast(null)} />
      )}
    </section>
  );
}

/** Подпись + контрол. */
function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      <span
        style={{
          display: "block",
          marginBottom: 6,
          color: MUTED,
          fontSize: 12,
        }}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

const inputStyle: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  background: CARD,
  color: TEXT,
  border: `1px solid ${BORDER}`,
  borderRadius: 8,
  padding: "8px 10px",
  fontSize: 13,
  outline: "none",
};

const buttonStyle: CSSProperties = {
  background: CARD,
  color: TEXT,
  border: `1px solid ${BORDER}`,
  borderRadius: 8,
  padding: "8px 14px",
  fontSize: 13,
  cursor: "pointer",
};

const rangeStyle: CSSProperties = {
  width: "100%",
  accentColor: ACCENT,
  cursor: "pointer",
};

/** #rrggbb из RGBA-массива. */
function rgbaToHex([r, g, b]: Rgba): string {
  return `#${channelToHex(r)}${channelToHex(g)}${channelToHex(b)}`;
}

/** RGBA из #rgb или #rrggbb; альфа всегда 255. */
function hexToRgba(hex: string): Rgba {
  const [r, g, b] = hexToRgb(hex);
  return [r, g, b, 255];
}

/** RGB из #rgb или #rrggbb. */
function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value.slice(0, 6);
  const parsed = Number.parseInt(full, 16);
  if (Number.isNaN(parsed)) {
    return [0, 255, 127];
  }
  return [(parsed >> 16) & 0xff, (parsed >> 8) & 0xff, parsed & 0xff];
}

/** Компонент 0..255 → две hex-цифры. */
function channelToHex(value: number): string {
  return Math.max(0, Math.min(255, Math.round(value)))
    .toString(16)
    .padStart(2, "0");
}
