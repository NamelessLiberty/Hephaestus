"use client";

import * as React from "react";

import { DialogContext } from "./dialog-context";
import type { DialogContextValue } from "./dialog-context";

/**
 * Props for {@link Dialog}.
 */
export interface DialogProps {
  /** Controlled open state. Omit for uncontrolled state via `defaultOpen`. */
  open?: boolean;
  /** Initial open state when uncontrolled. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired whenever the open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Closes the dialog when clicking the backdrop overlay. Defaults to `true`. */
  closeOnBackdropClick?: boolean;
  /** Closes the dialog when pressing `Escape`. Defaults to `true`. */
  closeOnEscape?: boolean;
  /** Dialog subcomponents (`DialogTrigger`, `DialogContent`, etc.). */
  children?: React.ReactNode;
}

/**
 * Root state provider for modal dialogs, coordinating {@link DialogTrigger},
 * {@link DialogContent}, and action/cancel controls.
 *
 * @example
 * ```tsx
 * <Dialog>
 *   <DialogTrigger>Open</DialogTrigger>
 *   <DialogContent>
 *     <DialogHeader>
 *       <DialogTitle>Confirm action</DialogTitle>
 *       <DialogDescription>This cannot be undone.</DialogDescription>
 *     </DialogHeader>
 *     <DialogFooter>
 *       <DialogCancel>Cancel</DialogCancel>
 *       <DialogAction>Continue</DialogAction>
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 * ```
 */
export function Dialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  children,
}: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;

  const titleId = React.useId();
  const descriptionId = React.useId();

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange],
  );

  const value = React.useMemo<DialogContextValue>(
    () => ({
      open,
      setOpen,
      closeOnBackdropClick,
      closeOnEscape,
      titleId,
      descriptionId,
    }),
    [
      open,
      setOpen,
      closeOnBackdropClick,
      closeOnEscape,
      titleId,
      descriptionId,
    ],
  );

  return (
    <DialogContext.Provider value={value}>{children}</DialogContext.Provider>
  );
}
