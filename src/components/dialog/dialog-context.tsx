"use client";

import * as React from "react";

/**
 * Width presets supported by {@link DialogContent}.
 */
export type DialogSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Surface effect options supported by {@link DialogContent}.
 */
export type DialogEffect = "none" | "frost" | "blur";

/**
 * Shared state provided by {@link Dialog} to its subcomponents.
 */
export interface DialogContextValue {
  /** Whether the dialog is currently open. */
  open: boolean;
  /** Updates the dialog's open state. */
  setOpen: (open: boolean) => void;
  /** Whether clicking the backdrop overlay closes the dialog. */
  closeOnBackdropClick: boolean;
  /** Whether pressing the Escape key closes the dialog. */
  closeOnEscape: boolean;
  /** Generated ID bound to {@link DialogTitle} for `aria-labelledby`. */
  titleId: string;
  /** Generated ID bound to {@link DialogDescription} for `aria-describedby`. */
  descriptionId: string;
}

/**
 * React context connecting {@link Dialog} with its trigger, content, header, and action subcomponents.
 */
export const DialogContext = React.createContext<DialogContextValue | null>(
  null,
);

/**
 * Reads the nearest {@link DialogContext}.
 *
 * @throws If called outside a {@link Dialog}.
 */
export function useDialog(): DialogContextValue {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    throw new Error("Dialog subcomponents must be used within a <Dialog>");
  }
  return ctx;
}
