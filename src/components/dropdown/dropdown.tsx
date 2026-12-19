"use client";

import * as React from "react";

import { DropdownContext } from "./dropdown-context";

/**
 * Props accepted by {@link Dropdown}.
 */
export interface DropdownProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial uncontrolled open state. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when the open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Dropdown trigger and content children. */
  children: React.ReactNode;
}

/**
 * Root state and dismissal coordinator for a {@link Dropdown} menu.
 */
export function Dropdown({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: DropdownProps) {
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = isControlled ? openProp : internalOpen;
  const triggerRef = React.useRef<HTMLSpanElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target)) return;
      if (contentRef.current?.contains(target)) return;
      if ((target as HTMLElement).closest?.("[data-slot=dropdown-sub-content]"))
        return;
      setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, setOpen]);

  const contextValue = React.useMemo(
    () => ({ open, setOpen, triggerRef, contentRef }),
    [open, setOpen],
  );

  return (
    <DropdownContext.Provider value={contextValue}>
      {children}
    </DropdownContext.Provider>
  );
}
