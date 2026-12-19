"use client";

import * as React from "react";

/**
 * Preferred side of the trigger where {@link TooltipContent} appears.
 */
export type TooltipSide = "top" | "bottom" | "left" | "right";

/**
 * Alignment along the perpendicular axis relative to the trigger.
 */
export type TooltipAlign = "start" | "center" | "end";

/**
 * Supported visual variants for {@link TooltipContent}.
 */
export type TooltipVariant = "inverted" | "default";

const DEFAULT_DELAY_MS = 200;

export type TooltipProviderContextValue = {
  /** Default hover open delay in milliseconds. */
  delayDuration: number;
};

export const TooltipProviderContext =
  React.createContext<TooltipProviderContextValue>({
    delayDuration: DEFAULT_DELAY_MS,
  });

/**
 * Props accepted by {@link TooltipProvider}.
 */
export type TooltipProviderProps = {
  /** Default hover delay in milliseconds shared by descendant {@link Tooltip} instances. Defaults to `200`. */
  delayDuration?: number;
  /** Descendant elements. */
  children: React.ReactNode;
};

/**
 * Optional configuration provider for descendant {@link Tooltip} instances.
 */
export function TooltipProvider({
  delayDuration = DEFAULT_DELAY_MS,
  children,
}: TooltipProviderProps) {
  const value = React.useMemo(() => ({ delayDuration }), [delayDuration]);
  return (
    <TooltipProviderContext.Provider value={value}>
      {children}
    </TooltipProviderContext.Provider>
  );
}

/**
 * Context value shared between {@link Tooltip}, {@link TooltipTrigger}, and {@link TooltipContent}.
 */
export type TooltipContextValue = {
  /** Whether the tooltip is currently visible. */
  open: boolean;
  /** Immediately updates the open state. */
  setOpen: (open: boolean) => void;
  /** Schedules opening after the configured hover delay. */
  scheduleOpen: () => void;
  /** Cancels any pending open timer and closes the tooltip. */
  closeImmediate: () => void;
  /** Wrapper ref around the trigger element used for positioning. */
  triggerRef: React.RefObject<HTMLSpanElement | null>;
  /** Unique DOM id shared between `aria-describedby` and the tooltip panel. */
  tooltipId: string;
};

export const TooltipContext = React.createContext<TooltipContextValue | null>(
  null,
);

/**
 * Returns the nearest {@link TooltipContextValue}, throwing if called outside a {@link Tooltip}.
 */
export function useTooltip(): TooltipContextValue {
  const ctx = React.useContext(TooltipContext);
  if (ctx === null) {
    throw new Error("useTooltip must be used within a <Tooltip />");
  }
  return ctx;
}
