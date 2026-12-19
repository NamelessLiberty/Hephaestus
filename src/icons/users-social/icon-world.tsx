"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconWorld = createHephaestusIcon("IconWorld", () => (
  <>
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M3 12h18M12 3v18M7.5 5v14M16.5 5v14" />
  </>
));
