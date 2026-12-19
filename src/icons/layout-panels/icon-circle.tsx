"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconCircle = createHephaestusIcon("IconCircle", () => (
  <polygon
    points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
    fill="currentColor"
    fillOpacity={0.12}
  />
));
