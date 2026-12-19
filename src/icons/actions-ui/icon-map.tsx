"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconMap = createHephaestusIcon("IconMap", () => (
  <>
    <polygon
      points="3.5,5.5 9,3.5 15,5.5 20.5,3.5 20.5,18.5 15,20.5 9,18.5 3.5,20.5"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M9 3.5v15M15 5.5v15" />
  </>
));
