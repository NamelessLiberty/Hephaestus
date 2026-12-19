"use client";

import * as React from "react";

import { SheetContext } from "./sheet-context";

/**
 * Props accepted by {@link Sheet}.
 */
export type SheetProps = {
  /** Controlled open state. */
  open?: boolean;
  /** Initial uncontrolled open state. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback invoked when the open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Trigger and content children. */
  children: React.ReactNode;
};

/**
 * Root state provider for an edge-anchored slide-over {@link SheetContent} drawer.
 */
export function Sheet({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: SheetProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const titleId = React.useId();
  const descriptionId = React.useId();

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const ctxValue = React.useMemo(
    () => ({ open, setOpen, titleId, descriptionId }),
    [open, setOpen, titleId, descriptionId],
  );

  return (
    <SheetContext.Provider value={ctxValue}>{children}</SheetContext.Provider>
  );
}
