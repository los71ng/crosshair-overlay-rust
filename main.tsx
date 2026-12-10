import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SharedCrosshair from "./SharedCrosshair";

/**
 * Точка входа веб-версии.
 *
 * Один компонент решает, что показать:
 * `?d=` — присланный прицел, `?view=library` — MyLibrary, иначе Designer.
 */

const container = document.getElementById("root");
if (container !== null) {
  createRoot(container).render(
    <StrictMode>
      <SharedCrosshair />
    </StrictMode>,
  );
}
