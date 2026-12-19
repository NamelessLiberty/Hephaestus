"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconArrowsHorizontal = createHephaestusIcon(
  "IconArrowsHorizontal",
  () => (
    <>
      <path d="M4 12h16" />
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
    </>
  ),
);
