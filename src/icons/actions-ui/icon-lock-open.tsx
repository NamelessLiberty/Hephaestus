"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconLockOpen = createHephaestusIcon("IconLockOpen", () => (
  <>
    <rect
      x="5"
      y="10.5"
      width="14"
      height="10"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M8 10.5V7l2-3h4l2 2.5" />
    <path d="M12 14.5v2" />
  </>
));
