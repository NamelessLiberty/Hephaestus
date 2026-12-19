"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconRocket = createHephaestusIcon("IconRocket", () => (
  <>
    <polygon
      points="15,3.5 20.5,3.5 20.5,9 12,17.5 6.5,12"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M9.5 9H5L3.5 12.5 6.5 12M15 14.5V19l-3.5 1.5.5-3M4.5 19.5l3-3" />
  </>
));
