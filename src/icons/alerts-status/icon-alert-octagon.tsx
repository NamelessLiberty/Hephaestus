"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconAlertOctagon = createHephaestusIcon("IconAlertOctagon", () => (
  <>
    <polygon
      points="7.5,2.5 16.5,2.5 21.5,7.5 21.5,16.5 16.5,21.5 7.5,21.5 2.5,16.5 2.5,7.5"
      fill="currentColor"
      fillOpacity={0.18}
    />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.5h.01" />
  </>
));
