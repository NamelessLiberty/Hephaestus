"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconUserHeart = createHephaestusIcon("IconUserHeart", () => (
  <>
    <rect
      x="6.5"
      y="4"
      width="7"
      height="7"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M3.5 20l2-5.5h7" />
    <polygon
      points="18,20.5 14.5,17 14.5,14.5 16.5,13 18,15 19.5,13 21.5,14.5 21.5,17"
      fill="currentColor"
      fillOpacity={0.2}
    />
  </>
));
