"use client";

import * as React from "react";

import { PopoverContext } from "./popover-context";

/**
 * Props accepted by {@link Popover}.
 */
export type PopoverProps = {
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
 * Root state provider for an interactive floating {@link PopoverContent} anchored to a {@link PopoverTrigger}.
 */
export function Popover({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const triggerRef = React.useRef<HTMLSpanElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const contentId = React.useId();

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

  React.useEffect(() => {
    if (!open) {
      return;
    }
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (target === null) {
        return;
      }
      if (
        triggerRef.current?.contains(target) ||
        contentRef.current?.contains(target) ||
        (target instanceof Element &&
          target.closest(
            '[data-slot="dropdown-content"], [data-slot="dropdown-sub-content"], [data-slot="select-content"], [data-slot="popover-content"]',
          ) !== null)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, setOpen]);

  const ctxValue = React.useMemo(
    () => ({ open, setOpen, triggerRef, contentRef, contentId }),
    [open, setOpen, contentId],
  );

  return (
    <PopoverContext.Provider value={ctxValue}>
      {children}
    </PopoverContext.Provider>
  );
}
