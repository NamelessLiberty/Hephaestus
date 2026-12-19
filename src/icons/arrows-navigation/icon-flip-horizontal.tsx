"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconFlipHorizontal = createHephaestusIcon(
  "IconFlipHorizontal",
  () => (
    <>
      <path d="M12 3v18" />
      <polygon
        points="8,7 3.5,17 8,17"
        fill="currentColor"
        fillOpacity={0.14}
      />
      <polygon points="16,7 20.5,17 16,17" />
    </>
  ),
);
