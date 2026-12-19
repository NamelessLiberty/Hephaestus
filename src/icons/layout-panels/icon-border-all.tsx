"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconBorderAll = createHephaestusIcon("IconBorderAll", () => (
  <>
    <rect
      x="4"
      y="4"
      width="16"
      height="16"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M12 4v16M4 12h16" />
  </>
));
