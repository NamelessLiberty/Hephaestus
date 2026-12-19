"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconId = createHephaestusIcon("IconId", () => (
  <>
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect x="6" y="8.5" width="4" height="4" />
    <path d="M13 9.5h5M13 13h5M6 15.5h5" />
  </>
));
