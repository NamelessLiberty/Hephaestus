"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconCarouselHorizontal = createHephaestusIcon(
  "IconCarouselHorizontal",
  () => (
    <>
      <rect
        x="7"
        y="4.5"
        width="10"
        height="15"
        fill="currentColor"
        fillOpacity={0.16}
      />
      <path d="M3.5 7v10M20.5 7v10" />
    </>
  ),
);
