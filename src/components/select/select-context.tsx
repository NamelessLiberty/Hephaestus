"use client";

import * as React from "react";

/**
 * Supported sizes for {@link SelectTrigger}.
 */
export type SelectSize = "s" | "m" | "l";

/**
 * Context value shared by {@link Select} with its trigger, value, content, and item descendants.
 */
export interface SelectContextValue {
  /** Whether multiple options can be selected simultaneously. */
  multiple: boolean;
  /** Currently selected value (string in single mode, string[] in multiple mode). */
  value: string | string[] | undefined;
  /** Selects or toggles a value. */
  selectValue: (value: string, label?: React.ReactNode) => void;
  /** Registers an item's display label for the selected value readout. */
  registerLabel: (value: string, label: React.ReactNode) => void;
  /** Map of registered item values to display labels. */
  labels: Record<string, React.ReactNode>;
  /** Whether the select popover is open. */
  open: boolean;
  /** Updates the open state. */
  setOpen: (open: boolean) => void;
  /** Disables interaction. */
  disabled: boolean;
  /** Marks the select as invalid. */
  invalid: boolean;
  /** Ref to the trigger button for positioning and outside-click checks. */
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  /** Ref to the listbox content for outside-click checks. */
  contentRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * React context for {@link Select}.
 */
export const SelectContext = React.createContext<SelectContextValue | null>(
  null,
);

/**
 * Reads the nearest {@link SelectContext}. Throws if used outside {@link Select}.
 */
export function useSelect(): SelectContextValue {
  const ctx = React.useContext(SelectContext);
  if (!ctx) {
    throw new Error("Select subcomponents must be rendered inside <Select>.");
  }
  return ctx;
}
