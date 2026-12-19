"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconAlertCircle = createHephaestusIcon("IconAlertCircle", () => (
  <>
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M12 8v5" />
    <rect
      x="11.25"
      y="15.5"
      width="1.5"
      height="1.5"
      fill="currentColor"
      stroke="none"
    />
  </>
));
