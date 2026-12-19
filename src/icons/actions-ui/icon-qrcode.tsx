"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconQrcode = createHephaestusIcon("IconQrcode", () => (
  <>
    <rect
      x="4"
      y="4"
      width="6"
      height="6"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <rect
      x="14"
      y="4"
      width="6"
      height="6"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <rect
      x="4"
      y="14"
      width="6"
      height="6"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M14 14h2v2h-2zM18 14h2v2M14 18h6v2" />
  </>
));
