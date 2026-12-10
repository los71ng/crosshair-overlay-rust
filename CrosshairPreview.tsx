import { type ReactNode } from "react";
import { type Settings } from "./share";

/**
 * Векторное превью прицела без растровых ассетов.
 * Используется и в Designer, и в полноэкранном SharedCrosshair.
 */

const PREVIEW_BG = "#222222";
const PREVIEW_BORDER = "#3A3A3A";

export default function CrosshairPreview({
  settings,
  size = 220,
}: {
  settings: Settings;
  size?: number;
}) {
  const color = `rgba(${settings.color[0]}, ${settings.color[1]}, ${
    settings.color[2]
  }, ${settings.opacity / 255})`;
  const center = 100;
  const stroke = Math.max(settings.thickness, 1);

  let shape: ReactNode;

  if (settings.kind === "dot") {
    shape = (
      <circle cx={center} cy={center} r={Math.max(stroke, 2)} fill={color} />
    );
  } else if (settings.kind === "ring") {
    shape = (
      <circle
        cx={center}
        cy={center}
        r={Math.max(settings.length, 8)}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
      />
    );
  } else {
    // Крест: четыре луча с отступом от центра.
    const from = settings.gap;
    const to = settings.gap + settings.length;
    const rays = [
      [center - to, center, center - from, center],
      [center + from, center, center + to, center],
      [center, center - to, center, center - from],
      [center, center + from, center, center + to],
    ];

    shape = (
      <g stroke={color} strokeWidth={stroke} strokeLinecap="round">
        {rays.map(([x1, y1, x2, y2], index) => (
          <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Превью прицела"
    >
      <circle cx={center} cy={center} r={92} fill={PREVIEW_BG} />
      <circle
        cx={center}
        cy={center}
        r={92}
        fill="none"
        stroke={PREVIEW_BORDER}
        strokeWidth={1}
      />
      {shape}
    </svg>
  );
}
