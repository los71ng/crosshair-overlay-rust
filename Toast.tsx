import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Простой Toast без сторонних библиотек.
 *
 * Появление и исчезновение — CSS-keyframes: карточка плавно выезжает снизу,
 * в конце показывается зелёная галочка и полоска оставшегося времени.
 */

const ACCENT = "#00FF7F";
const CARD = "rgba(42, 42, 42, 0.96)";
const TEXT = "#E6E8EB";

/** Общие keyframes, чтобы не плодить стили на каждый рендер. */
const KEYFRAMES = `
@keyframes toast-in {
  from { opacity: 0; transform: translate(-50%, 24px) scale(0.96); }
  to   { opacity: 1; transform: translate(-50%, 0) scale(1); }
}
@keyframes toast-out {
  from { opacity: 1; transform: translate(-50%, 0) scale(1); }
  to   { opacity: 0; transform: translate(-50%, 16px) scale(0.97); }
}
@keyframes toast-progress {
  from { transform: scaleX(1); }
  to   { transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .toast-root { animation: none !important; }
  .toast-progress { animation: none !important; }
}
`;

export default function Toast({
  message,
  duration = 2500,
  onClose,
}: {
  message: string;
  duration?: number;
  onClose?: () => void;
}) {
  const [closing, setClosing] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    // За 220 мс до конца запускаем анимацию исчезновения.
    const hideTimer = window.setTimeout(
      () => setClosing(true),
      Math.max(duration - 220, 0),
    );
    const closeTimer = window.setTimeout(
      () => onCloseRef.current?.(),
      duration,
    );

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(closeTimer);
    };
  }, [duration]);

  const style: CSSProperties = {
    position: "fixed",
    left: "50%",
    bottom: 28,
    transform: "translate(-50%, 0)",
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 18px 12px 14px",
    borderRadius: 14,
    background: CARD,
    border: `1px solid rgba(0, 255, 127, 0.6)`,
    color: TEXT,
    fontSize: 13.5,
    boxShadow:
      "0 18px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 255, 127, 0.08)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    zIndex: 1000,
    pointerEvents: "none",
    maxWidth: "calc(100vw - 32px)",
    boxSizing: "border-box",
    overflow: "hidden",
    animation: closing
      ? "toast-out 220ms ease-in forwards"
      : "toast-in 300ms cubic-bezier(0.22, 1, 0.36, 1) both",
  };

  return (
    <>
      <style>{KEYFRAMES}</style>
      <div className="toast-root" role="status" aria-live="polite" style={style}>
        {/* Зелёная галочка в кружке. */}
        <span
          aria-hidden="true"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 26,
            height: 26,
            flex: "0 0 auto",
            borderRadius: "50%",
            background: ACCENT,
            color: "#07160D",
            fontSize: 15,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          ✓
        </span>

        <span>{message}</span>

        {/* Полоска, показывающая оставшееся время. */}
        <span
          aria-hidden="true"
          className="toast-progress"
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: 2,
            background: ACCENT,
            transformOrigin: "left center",
            animation: `toast-progress ${duration}ms linear forwards`,
          }}
        />
      </div>
    </>
  );
}
