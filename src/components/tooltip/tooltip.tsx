"use client";

import * as React from "react";

import { TooltipContext, TooltipProviderContext } from "./tooltip-context";

/**
 * Props accepted by {@link Tooltip}.
 */
export type TooltipProps = {
  /** Controlled open state. */
  open?: boolean;
  /** Initial uncontrolled open state. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback invoked when visibility changes. */
  onOpenChange?: (open: boolean) => void;
  /** Delay in milliseconds before opening on hover. Overrides {@link TooltipProvider}. */
  delayDuration?: number;
  /** Trigger and content children. */
  children: React.ReactNode;
};

/**
 * Root controller for an accessible hover/focus {@link TooltipContent} anchored to {@link TooltipTrigger}.
 */
export function Tooltip({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  delayDuration: propDelay,
  children,
}: TooltipProps) {
  const provider = React.useContext(TooltipProviderContext);
  const delayDuration = propDelay ?? provider.delayDuration;
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const triggerRef = React.useRef<HTMLSpanElement | null>(null);
  const timerRef = React.useRef<number | null>(null);
  const tooltipId = React.useId();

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

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleOpen = React.useCallback(() => {
    clearTimer();
    if (delayDuration <= 0) {
      setOpen(true);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      setOpen(true);
    }, delayDuration);
  }, [clearTimer, delayDuration, setOpen]);

  const closeImmediate = React.useCallback(() => {
    clearTimer();
    setOpen(false);
  }, [clearTimer, setOpen]);

  React.useEffect(() => clearTimer, [clearTimer]);

  React.useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeImmediate();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeImmediate]);

  const ctxValue = React.useMemo(
    () => ({
      open,
      setOpen,
      scheduleOpen,
      closeImmediate,
      triggerRef,
      tooltipId,
    }),
    [open, setOpen, scheduleOpen, closeImmediate, tooltipId],
  );

  return (
    <TooltipContext.Provider value={ctxValue}>
      {children}
    </TooltipContext.Provider>
  );
}
