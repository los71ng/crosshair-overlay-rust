import { useState } from "react";
import CrosshairPreview from "./CrosshairPreview";
import { readSavedCrosshairs, type SavedCrosshair } from "./library";
import { type CrosshairKind } from "./share";

/**
 * Главная страница — библиотека сохранённых прицелов.
 * Читает массив из localStorage (`savedCrosshairs`) при открытии.
 */

const ACCENT = "#00FF7F";
const BG = "#1A1A1A";
const CARD = "#2A2A2A";
const BORDER = "#3A3A3A";
const TEXT = "#E6E8EB";
const MUTED = "#8A8F98";
const MUTED_DIM = "#6B7280";

const FONT = "Inter, Segoe UI, system-ui, -apple-system, sans-serif";

/** Стили с hover-анимациями: в inline-style псевдоклассы недоступны. */
const STYLE = `
.mylib-card {
  background: ${CARD};
  border: 1px solid ${BORDER};
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
  will-change: transform;
}
.mylib-card:hover {
  transform: translateY(-5px);
  border-color: rgba(0, 255, 127, 0.45);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(0, 255, 127, 0.08);
}

.mylib-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 24px;
  margin-top: 10px;
  border: 1px solid ${ACCENT};
  border-radius: 10px;
  background: ${ACCENT};
  color: #07160D;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;
}
.mylib-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(0, 255, 127, 0.28);
}
.mylib-cta:active {
  transform: translateY(0);
  box-shadow: 0 6px 14px rgba(0, 255, 127, 0.2);
}

.mylib-empty-icon {
  animation: mylib-float 3.4s ease-in-out infinite;
  filter: drop-shadow(0 0 18px rgba(0, 255, 127, 0.3));
}
@keyframes mylib-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@media (prefers-reduced-motion: reduce) {
  .mylib-card, .mylib-cta {
    transition: none;
  }
  .mylib-card:hover, .mylib-cta:hover {
    transform: none;
  }
  .mylib-empty-icon {
    animation: none;
  }
}
`;

export default function MyLibrary() {
  const [items] = useState<SavedCrosshair[]>(() => readSavedCrosshairs());

  return (
    <main
      style={{
        minHeight: "100vh",
        background: BG,
        color: TEXT,
        padding: "clamp(16px, 4vw, 40px)",
        boxSizing: "border-box",
        fontFamily: FONT,
      }}
    >
      <style>{STYLE}</style>

      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: "clamp(16px, 3vw, 28px)",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(24px, 4vw, 32px)",
              fontWeight: 600,
            }}
          >
            My Library
          </h1>
          <p style={{ margin: "4px 0 0", color: MUTED, fontSize: 13 }}>
            Сохранённые прицелы: {items.length}
          </p>
        </div>

        <a
          href="/"
          style={{
            color: ACCENT,
            fontSize: 13,
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          ← В редактор
        </a>
      </header>

      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {items.map((item) => (
            <article key={item.id} className="mylib-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                <CrosshairPreview settings={item} size={140} />
              </div>

              <h2
                style={{
                  margin: 0,
                  fontSize: 15,
                  fontWeight: 600,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
                title={item.name}
              >
                {item.name}
              </h2>
              <p style={{ margin: 0, color: MUTED, fontSize: 12 }}>
                {item.created}
              </p>
              <p style={{ margin: 0, color: MUTED_DIM, fontSize: 12 }}>
                {kindLabel(item.kind)} · прозрачность{" "}
                {Math.round((1 - item.opacity / 255) * 100)}%
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

/** Заглушка для пустой библиотеки. */
function EmptyState() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 6,
        padding: "clamp(36px, 8vw, 80px) 20px",
        border: `1px dashed ${BORDER}`,
        borderRadius: 18,
        background:
          "radial-gradient(circle at 50% 0%, rgba(0,255,127,0.07), rgba(42,42,42,0.32) 62%)",
      }}
    >
      <svg
        className="mylib-empty-icon"
        width={120}
        height={120}
        viewBox="0 0 120 120"
        aria-hidden="true"
        style={{ marginBottom: 6 }}
      >
        <circle
          cx={60}
          cy={60}
          r={46}
          fill="none"
          stroke="rgba(0,255,127,0.25)"
          strokeWidth={2}
        />
        <circle
          cx={60}
          cy={60}
          r={30}
          fill="none"
          stroke="rgba(0,255,127,0.45)"
          strokeWidth={2}
        />
        <path
          d="M60 4v18M60 98v18M4 60h18M98 60h18"
          stroke={ACCENT}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <circle cx={60} cy={60} r={5} fill={ACCENT} />
      </svg>

      <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>
        Библиотека пуста
      </h2>
      <p style={{ margin: 0, maxWidth: 380, color: MUTED, fontSize: 13.5 }}>
        Настройте прицел в Designer или откройте чужую ссылку — сохранённые
        прицелы появятся здесь.
      </p>
      <a href="/" className="mylib-cta">
        Создать первый прицел
      </a>
    </div>
  );
}

/** Русская подпись типа прицела. */
function kindLabel(kind: CrosshairKind): string {
  switch (kind) {
    case "dot":
      return "Точка";
    case "ring":
      return "Круг";
    default:
      return "Крест";
  }
}
