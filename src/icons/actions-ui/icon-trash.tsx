"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconTrash = createHephaestusIcon("IconTrash", () => (
  <>
    <path d="M4 6.5h16" />
    <path d="M9 6.5V4h6v2.5" />
    <polygon
      points="6,6.5 18,6.5 17,20 7,20"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M10 10.5v6M14 10.5v6" />
  </>
));
