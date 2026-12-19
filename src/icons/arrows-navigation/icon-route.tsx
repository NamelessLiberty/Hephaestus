"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconRoute = createHephaestusIcon("IconRoute", () => (
  <>
    <rect
      x="4"
      y="16"
      width="4"
      height="4"
      fill="currentColor"
      fillOpacity={0.2}
    />
    <rect
      x="16"
      y="4"
      width="4"
      height="4"
      fill="currentColor"
      fillOpacity={0.2}
    />
    <path d="M8 18h6l2-2V12l-2-2H8l-2-2V6h10" />
  </>
));
