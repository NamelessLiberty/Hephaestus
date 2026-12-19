"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconColorSwatch = createHephaestusIcon("IconColorSwatch", () => (
  <>
    <rect
      x="4"
      y="4"
      width="6"
      height="16"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M10 10l6-5 4 4-9 9M10 14h10v6H10" />
  </>
));
