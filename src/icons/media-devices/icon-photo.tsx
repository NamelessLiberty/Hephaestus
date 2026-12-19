"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconPhoto = createHephaestusIcon("IconPhoto", () => (
  <>
    <rect
      x="3.5"
      y="4.5"
      width="17"
      height="15"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M3.5 16l5-5 4 4 3-3 5 5" />
    <rect x="14" y="7.5" width="2.5" height="2.5" fill="currentColor" />
  </>
));
