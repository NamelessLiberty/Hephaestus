"use client"

import { createHephaestusIcon } from "../create-icon"

export const IconDice = createHephaestusIcon("IconDice", () => (
  <>
    <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" fillOpacity="0.14" stroke="none" />
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="8.5" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="8.5" cy="15.5" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="15.5" r="0.85" fill="currentColor" stroke="none" />
  </>
))
