"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconLibrary = createHephaestusIcon("IconLibrary", () => (
  <>
    <rect
      x="4"
      y="4"
      width="4"
      height="16"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect
      x="10"
      y="4"
      width="4"
      height="16"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <polygon
      points="16,5 20,4 21.5,19 17.5,20"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M4 8h4M10 8h4" />
  </>
));
