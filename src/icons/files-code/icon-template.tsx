"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconTemplate = createHephaestusIcon("IconTemplate", () => (
  <>
    <rect
      x="4"
      y="4"
      width="16"
      height="4.5"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <rect
      x="4"
      y="11.5"
      width="7"
      height="8.5"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M14 12h6M14 16h6M14 20h6" />
  </>
));
