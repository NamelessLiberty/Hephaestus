"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconProgress = createHephaestusIcon("IconProgress", () => (
  <>
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      strokeOpacity={0.35}
    />
    <path d="M12 3h4l5 5v8l-5 5h-4" />
  </>
));
