"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconHelpCircle = createHephaestusIcon("IconHelpCircle", () => (
  <>
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M9.5 9.5V8h5v2.5L12 12v1.5" />
    <rect
      x="11.25"
      y="16"
      width="1.5"
      height="1.5"
      fill="currentColor"
      stroke="none"
    />
  </>
));
