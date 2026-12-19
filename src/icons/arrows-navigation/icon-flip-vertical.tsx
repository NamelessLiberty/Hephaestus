"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconFlipVertical = createHephaestusIcon("IconFlipVertical", () => (
  <>
    <path d="M3 12h18" />
    <polygon points="7,8 17,3.5 17,8" fill="currentColor" fillOpacity={0.14} />
    <polygon points="7,16 17,20.5 17,16" />
  </>
));
