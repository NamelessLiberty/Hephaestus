"use client"

import { createHephaestusIcon } from "../create-icon"

export const IconRadar = createHephaestusIcon("IconRadar", () => (
  <>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.12} />
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.75" />
    <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
    <path d="M12 12l5.9-5.9" />
  </>
))
