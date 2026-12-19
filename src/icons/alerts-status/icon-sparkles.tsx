"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconSparkles = createHephaestusIcon("IconSparkles", () => (
  <>
    <polygon
      points="10,3 12,8 17,10 12,12 10,17 8,12 3,10 8,8"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M18 14v5M15.5 16.5h5" />
  </>
));
