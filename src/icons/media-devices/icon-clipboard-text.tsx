"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconClipboardText = createHephaestusIcon(
  "IconClipboardText",
  () => (
    <>
      <polygon
        points="5,5.5 8.5,5.5 8.5,4 15.5,4 15.5,5.5 19,5.5 19,20.5 5,20.5"
        fill="currentColor"
        fillOpacity={0.14}
      />
      <rect x="9" y="3" width="6" height="3" />
      <path d="M9 11h6M9 14.5h6M9 18h3" />
    </>
  ),
);
