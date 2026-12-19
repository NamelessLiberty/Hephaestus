"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconEyeCheck = createHephaestusIcon("IconEyeCheck", () => (
  <>
    <path d="M2.5 12L7 6.5h10L21.5 12 19 15M12 17.5H7L2.5 12" />
    <rect
      x="10"
      y="10"
      width="4"
      height="4"
      fill="currentColor"
      fillOpacity={0.2}
    />
    <path d="M15 18l2 2 4-4" />
  </>
));
