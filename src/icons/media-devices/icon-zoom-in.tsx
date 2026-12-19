"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconZoomIn = createHephaestusIcon("IconZoomIn", () => (
  <>
    <polygon
      points="7.5,3.5 13.5,3.5 17,7 17,13 13.5,16.5 7.5,16.5 4,13 4,7"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M15.5 15.5L20.5 20.5M10.5 7.5v5M8 10h5" />
  </>
));
