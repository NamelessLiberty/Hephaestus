"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconSquareCheck = createHephaestusIcon("IconSquareCheck", () => (
  <>
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M8.5 12.25l2.5 2.5 4.5-5" />
  </>
));
