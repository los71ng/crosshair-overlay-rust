import { useMemo, useState } from "react";
import CrosshairPreview from "./CrosshairPreview";
import Designer from "./Designer";
import MyLibrary from "./MyLibrary";
import Toast from "./Toast";
import {
  LIBRARY_URL,
  LIBRARY_VIEW,
  readSavedCrosshairs,
  uniqueCrosshairName,
  writeSavedCrosshairs,
  type SavedCrosshair,
} from "./library";
import { decodeCrosshair, type Settings } from "./share";

/**
 * Корневой компонент приложения.
 *
 * `?d=<base64>` — показать присланный прицел;
 * `?view=library` — главная страница MyLibrary;
 * иначе — обычный редактор Designer.
 */

const ACCENT = "#00FF7F";
const BG = "#1A1A1A";
const TEXT = "#E6E8EB";

/** Сколько держим тост на экране перед переходом в библиотеку. */
const SUCCESS_TOAST_MS = 2000;
const REDIRECT_DELAY_MS = 2100;

export default function SharedCrosshair() {
  // Параметры адреса не меняются без перезагрузки, читаем один раз.
  const params = useMemo<URLSearchParams | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }
    return new URLSearchParams(window.location.search);
  }, []);

  const shared = useMemo<Settings | null>(() => {
    const encoded = params?.get("d");
    if (!encoded) {
      return null;
    }
    return decodeCrosshair(encoded);
  }, [params]);

  if (shared === null) {
    // Главная страница с библиотекой либо обычный редактор.
    return params?.get("view") === LIBRARY_VIEW ? <MyLibrary /> : <Designer />;
  }

  return <SharedView settings={shared} />;
}

/** Полноэкранный просмотр чужого прицела. */
function SharedView({ settings }: { settings: Settings }) {
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  /** Сохраняет прицел в localStorage и уводит пользователя в MyLibrary. */
  function handleSave() {
    if (saving) {
      return;
    }
    setSaving(true);

    try {
      const items = readSavedCrosshairs();
      const saved: SavedCrosshair = {
        ...settings,
        id: Date.now(),
        name: uniqueCrosshairName(settings.name, items),
      };
      writeSavedCrosshairs([...items, saved]);

      setToast("Прицел добавлен в вашу библиотеку!");
      window.setTimeout(() => {
        window.location.assign(LIBRARY_URL);
      }, REDIRECT_DELAY_MS);
    } catch {
      // Например, localStorage запрещён в приватном режиме.
      setSaving(false);
      setToast("Не удалось сохранить прицел");
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: BG,
        color: TEXT,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: 24,
        boxSizing: "border-box",
        fontFamily: "Inter, Segoe UI, system-ui, -apple-system, sans-serif",
      }}
    >
      <CrosshairPreview settings={settings} size={360} />

      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        style={{
          minWidth: 280,
          minHeight: 52,
          padding: "14px 28px",
          borderRadius: 12,
          border: `1px solid ${ACCENT}`,
          background: saving ? "#234034" : ACCENT,
          color: saving ? "#8A8F98" : "#07160D",
          fontSize: 15,
          fontWeight: 600,
          cursor: saving ? "default" : "pointer",
        }}
      >
        {saving ? "Сохраняем…" : "Сохранить в библиотеку"}
      </button>

      {toast !== null && (
        <Toast
          message={toast}
          duration={SUCCESS_TOAST_MS}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
}
