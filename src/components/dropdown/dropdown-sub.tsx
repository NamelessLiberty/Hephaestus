"use client";

import * as React from "react";

import { DropdownSubContext } from "./dropdown-context";

/**
 * Props accepted by {@link DropdownSub}.
 */
export interface DropdownSubProps {
  /** Sub-trigger and sub-content children. */
  children: React.ReactNode;
}

const SUBMENU_CLOSE_DELAY_MS = 150;

/**
 * Coordinates open/close state for a nested {@link DropdownSubTrigger} and {@link DropdownSubContent}.
 */
export function DropdownSub({ children }: DropdownSubProps) {
  const [open, setOpenState] = React.useState(false);
  const subTriggerRef = React.useRef<HTMLButtonElement>(null);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const clearCloseTimer = React.useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const setOpen = React.useCallback(
    (next: boolean) => {
      clearCloseTimer();
      setOpenState(next);
    },
    [clearCloseTimer],
  );

  const cancelClose = React.useCallback(() => {
    clearCloseTimer();
    setOpenState(true);
  }, [clearCloseTimer]);

  const scheduleClose = React.useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setOpenState(false);
    }, SUBMENU_CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  React.useEffect(() => clearCloseTimer, [clearCloseTimer]);

  const contextValue = React.useMemo(
    () => ({ open, setOpen, cancelClose, scheduleClose, subTriggerRef }),
    [open, setOpen, cancelClose, scheduleClose],
  );

  return (
    <DropdownSubContext.Provider value={contextValue}>
      <div
        data-slot="dropdown-sub"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        {children}
      </div>
    </DropdownSubContext.Provider>
  );
}
