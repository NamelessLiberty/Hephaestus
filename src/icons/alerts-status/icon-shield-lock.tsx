"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconShieldLock = createHephaestusIcon("IconShieldLock", () => (
  <>
    <polygon
      points="12,2.5 20,5.5 20,12 12,21.5 4,12 4,5.5"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect x="9.5" y="11" width="5" height="4.5" />
    <path d="M10.5 11V9.25a1.5 1.5 0 0 1 3 0V11" />
  </>
));
