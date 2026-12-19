"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconBuildingSkyscraper = createHephaestusIcon(
  "IconBuildingSkyscraper",
  () => (
    <>
      <polygon
        points="5,20.5 5,8 10,3.5 10,20.5"
        fill="currentColor"
        fillOpacity={0.16}
      />
      <rect
        x="10"
        y="9"
        width="9"
        height="11.5"
        fill="currentColor"
        fillOpacity={0.12}
      />
      <path d="M3 20.5h18M13.5 13h2M13.5 16.5h2" />
    </>
  ),
);
