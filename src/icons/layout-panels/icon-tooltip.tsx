"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconTooltip = createHephaestusIcon("IconTooltip", () => (
  <>
    <polygon
      points="4,4 20,4 20,15 14,15 12,18 10,15 4,15"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect x="10.5" y="19" width="3" height="2" fill="currentColor" />
  </>
));
