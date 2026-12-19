"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconCircleDot = createHephaestusIcon("IconCircleDot", () => (
  <>
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect x="10.5" y="10.5" width="3" height="3" fill="currentColor" />
  </>
));
