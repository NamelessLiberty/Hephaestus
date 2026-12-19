"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconFlag = createHephaestusIcon("IconFlag", () => (
  <>
    <path d="M5 4v16.5" />
    <polygon
      points="5,4.5 19,4.5 16,9 19,13.5 5,13.5"
      fill="currentColor"
      fillOpacity={0.16}
    />
  </>
));
