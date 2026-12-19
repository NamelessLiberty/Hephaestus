"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconAdjustmentsHorizontal = createHephaestusIcon(
  "IconAdjustmentsHorizontal",
  () => (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
      <rect
        x="7"
        y="4"
        width="3"
        height="4"
        fill="currentColor"
        fillOpacity={0.25}
      />
      <rect
        x="14"
        y="10"
        width="3"
        height="4"
        fill="currentColor"
        fillOpacity={0.25}
      />
      <rect
        x="8"
        y="16"
        width="3"
        height="4"
        fill="currentColor"
        fillOpacity={0.25}
      />
    </>
  ),
);
