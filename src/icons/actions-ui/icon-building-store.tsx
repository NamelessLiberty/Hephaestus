"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconBuildingStore = createHephaestusIcon(
  "IconBuildingStore",
  () => (
    <>
      <polygon
        points="3,9 5,4 19,4 21,9 18.5,11 16,9 13.5,11 10.5,11 8,9 5.5,11"
        fill="currentColor"
        fillOpacity={0.16}
      />
      <path d="M5 11v9h14v-9M9 20v-5h6v5" />
    </>
  ),
);
