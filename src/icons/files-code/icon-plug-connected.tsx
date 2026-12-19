"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconPlugConnected = createHephaestusIcon(
  "IconPlugConnected",
  () => (
    <>
      <path d="M4 20l4.5-4.5M15.5 8.5L20 4" />
      <polygon
        points="10,7.5 16.5,14 14,16.5 7.5,10"
        fill="currentColor"
        fillOpacity={0.16}
      />
      <path d="M12.5 5l6.5 6.5" />
    </>
  ),
);
