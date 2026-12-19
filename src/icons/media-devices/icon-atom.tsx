"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconAtom = createHephaestusIcon("IconAtom", () => (
  <>
    <rect x="10.5" y="10.5" width="3" height="3" fill="currentColor" />
    <polygon points="4,8 20,16 16,20 4,12" strokeOpacity={0.75} />
    <polygon points="20,8 4,16 8,20 20,12" strokeOpacity={0.75} />
  </>
));
