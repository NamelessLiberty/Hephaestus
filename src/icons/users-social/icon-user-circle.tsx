"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconUserCircle = createHephaestusIcon("IconUserCircle", () => (
  <>
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect x="9.5" y="7.5" width="5" height="5" />
    <path d="M7 19l2-3.5h6L17 19" />
  </>
));
