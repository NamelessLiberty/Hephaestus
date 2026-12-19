"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconBox = createHephaestusIcon("IconBox", () => (
  <>
    <polygon
      points="12,2.5 20.5,7 20.5,17 12,21.5 3.5,17 3.5,7"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M3.5 7L12 11.5 20.5 7M12 11.5v10" />
  </>
));
