"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconCalendarEvent = createHephaestusIcon(
  "IconCalendarEvent",
  () => (
    <>
      <rect
        x="3.5"
        y="5"
        width="17"
        height="15.5"
        fill="currentColor"
        fillOpacity={0.14}
      />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
      <rect x="7.5" y="13" width="3.5" height="3.5" fill="currentColor" />
    </>
  ),
);
