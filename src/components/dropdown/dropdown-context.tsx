"use client";

import * as React from "react";

/**
 * Supported horizontal alignments for {@link DropdownContent}.
 */
export type DropdownAlign = "start" | "center" | "end";

/**
 * Supported vertical sides for {@link DropdownContent}.
 */
export type DropdownSide = "bottom" | "top";

/**
 * Context value shared by {@link Dropdown} with its trigger, content, and items.
 */
export interface DropdownContextValue {
  /** Whether the dropdown menu is currently open. */
  open: boolean;
  /** Updates the open state. */
  setOpen: (open: boolean) => void;
  /** Ref attached to the trigger wrapper for positioning and outside-click checks. */
  triggerRef: React.RefObject<HTMLSpanElement | null>;
  /** Ref attached to the menu content container for outside-click and keyboard navigation. */
  contentRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * React context for {@link Dropdown}.
 */
export const DropdownContext = React.createContext<DropdownContextValue | null>(
  null,
);

/**
 * Reads the nearest {@link DropdownContext}. Throws if used outside {@link Dropdown}.
 */
export function useDropdown(): DropdownContextValue {
  const ctx = React.useContext(DropdownContext);
  if (!ctx) {
    throw new Error(
      "Dropdown subcomponents must be rendered inside <Dropdown>.",
    );
  }
  return ctx;
}

/**
 * Context value shared by {@link DropdownSub} with its sub-trigger and sub-content.
 */
export interface DropdownSubContextValue {
  /** Whether the submenu is open. */
  open: boolean;
  /** Updates the submenu open state immediately. */
  setOpen: (open: boolean) => void;
  /** Cancels any pending close timer and opens the submenu. */
  cancelClose?: () => void;
  /** Schedules closing the submenu after a short hover grace period. */
  scheduleClose?: () => void;
  /** Ref to the sub-trigger element for positioning. */
  subTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

/**
 * React context for {@link DropdownSub}.
 */
export const DropdownSubContext =
  React.createContext<DropdownSubContextValue | null>(null);

/**
 * Reads the nearest {@link DropdownSubContext}. Throws if used outside {@link DropdownSub}.
 */
export function useDropdownSub(): DropdownSubContextValue {
  const ctx = React.useContext(DropdownSubContext);
  if (!ctx) {
    throw new Error(
      "DropdownSub subcomponents must be rendered inside <DropdownSub>.",
    );
  }
  return ctx;
}

/**
 * Context value shared by {@link DropdownRadioGroup} with {@link DropdownRadioItem} children.
 */
export interface DropdownRadioContextValue {
  /** Currently selected radio value. */
  value: string | undefined;
  /** Updates the selected radio value. */
  onValueChange?: (value: string) => void;
}

/**
 * React context for {@link DropdownRadioGroup}.
 */
export const DropdownRadioContext =
  React.createContext<DropdownRadioContextValue | null>(null);

/**
 * Reads the nearest {@link DropdownRadioContext}.
 */
export function useDropdownRadio(): DropdownRadioContextValue | null {
  return React.useContext(DropdownRadioContext);
}
