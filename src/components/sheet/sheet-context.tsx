"use client";

import * as React from "react";

/**
 * Edge of the viewport from which {@link SheetContent} slides in.
 */
export type SheetSide = "top" | "right" | "bottom" | "left";

/**
 * Width/height preset for {@link SheetContent}.
 */
export type SheetSize = "s" | "m" | "l" | "xl" | "full";

/**
 * Supported surface effects for {@link SheetContent}.
 */
export type SheetEffect = "none" | "frost" | "blur";

/**
 * Context value shared between {@link Sheet} and its subcomponents.
 */
export type SheetContextValue = {
  /** Whether the sheet is currently open. */
  open: boolean;
  /** Updates the open state. */
  setOpen: (open: boolean) => void;
  /** Unique DOM id for `aria-labelledby`. */
  titleId: string;
  /** Unique DOM id for `aria-describedby`. */
  descriptionId: string;
};

export const SheetContext = React.createContext<SheetContextValue | null>(null);

/**
 * Returns the nearest {@link SheetContextValue}, throwing if called outside a {@link Sheet}.
 */
export function useSheet(): SheetContextValue {
  const ctx = React.useContext(SheetContext);
  if (ctx === null) {
    throw new Error("useSheet must be used within a <Sheet />");
  }
  return ctx;
}
