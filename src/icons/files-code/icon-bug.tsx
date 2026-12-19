"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconBug = createHephaestusIcon("IconBug", () => (
  <>
    <polygon
      points="8,8 16,8 17,12 15,19 9,19 7,12"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M9 8V5.5h6V8M12 11v8M4 10h3M4 14h3M17 10h3M17 14h3M5 17l2-1.5M19 17l-2-1.5" />
  </>
));
