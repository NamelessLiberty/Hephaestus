"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconScissors = createHephaestusIcon("IconScissors", () => (
  <>
    <rect
      x="4"
      y="4.5"
      width="5"
      height="5"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <rect
      x="4"
      y="14.5"
      width="5"
      height="5"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M9 8.5L19.5 17M9 15.5L19.5 7" />
  </>
));
