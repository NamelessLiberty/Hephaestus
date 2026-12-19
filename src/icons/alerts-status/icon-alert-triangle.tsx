"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconAlertTriangle = createHephaestusIcon(
  "IconAlertTriangle",
  () => (
    <>
      <polygon
        points="12,3 21.5,20 2.5,20"
        fill="currentColor"
        fillOpacity={0.14}
      />
      <path d="M12 9v5" />
      <rect
        x="11.25"
        y="16.25"
        width="1.5"
        height="1.5"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
);
