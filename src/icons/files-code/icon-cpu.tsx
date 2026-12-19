"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconCpu = createHephaestusIcon("IconCpu", () => (
  <>
    <rect
      x="5.5"
      y="5.5"
      width="13"
      height="13"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect
      x="9.5"
      y="9.5"
      width="5"
      height="5"
      fill="currentColor"
      fillOpacity={0.22}
    />
    <path d="M9 3v2.5M15 3v2.5M9 18.5V21M15 18.5V21M3 9h2.5M3 15h2.5M18.5 9H21M18.5 15H21" />
  </>
));
