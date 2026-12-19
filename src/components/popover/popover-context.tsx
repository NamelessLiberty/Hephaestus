"use client";

import * as React from "react";

/**
 * Preferred side of the trigger where {@link PopoverContent} appears.
 */
export type PopoverSide = "top" | "bottom" | "left" | "right";

/**
 * Alignment along the perpendicular axis relative to the trigger.
 */
export type PopoverAlign = "start" | "center" | "end";

/**
 * Context value shared between {@link Popover} and its subcomponents.
 */
export type PopoverContextValue = {
  /** Whether the popover panel is currently open. */
  open: boolean;
  /** Updates the open state. */
  setOpen: (open: boolean) => void;
  /** Wrapper ref around the trigger element used for positioning. */
  triggerRef: React.RefObject<HTMLSpanElement | null>;
  /** Ref attached to the floating {@link PopoverContent} container. */
  contentRef: React.RefObject<HTMLDivElement | null>;
  /** Unique DOM id shared between `aria-controls` and the popover panel. */
  contentId: string;
};

export const PopoverContext = React.createContext<PopoverContextValue | null>(
  null,
);

/**
 * Returns the nearest {@link PopoverContextValue}, throwing if called outside a {@link Popover}.
 */
export function usePopover(): PopoverContextValue {
  const ctx = React.useContext(PopoverContext);
  if (ctx === null) {
    throw new Error("usePopover must be used within a <Popover />");
  }
  return ctx;
}
