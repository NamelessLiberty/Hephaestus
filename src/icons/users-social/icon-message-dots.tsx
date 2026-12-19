"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconMessageDots = createHephaestusIcon("IconMessageDots", () => (
  <>
    <polygon
      points="3.5,4.5 20.5,4.5 20.5,16.5 11.5,16.5 7,20.5 7,16.5 3.5,16.5"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <rect x="7.5" y="9.5" width="2" height="2" fill="currentColor" />
    <rect x="11" y="9.5" width="2" height="2" fill="currentColor" />
    <rect x="14.5" y="9.5" width="2" height="2" fill="currentColor" />
  </>
));
