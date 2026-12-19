"use client";

import { createHephaestusIcon } from "../create-icon";

export const IconChartDots = createHephaestusIcon("IconChartDots", () => (
  <>
    <path d="M4 4v16h16" />
    <rect x="7.5" y="13.5" width="3" height="3" fill="currentColor" />
    <rect x="11.5" y="7.5" width="3" height="3" fill="currentColor" />
    <rect x="16.5" y="10.5" width="3" height="3" fill="currentColor" />
    <path d="M10 13.5l2-3M14.5 9.5l2 1.5" />
  </>
));
