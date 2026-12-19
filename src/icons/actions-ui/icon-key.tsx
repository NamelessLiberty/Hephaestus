"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconKey = createHephaestusIcon("IconKey", () => (
  <>
    <polygon
      points="4.5,12 7.5,8.5 11.5,8.5 13,12 11.5,15.5 7.5,15.5"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M13 12h7.5v3M17 12v2.5" />
  </>
));
