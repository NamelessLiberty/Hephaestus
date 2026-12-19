"use client";

import * as React from "react";

/**
 * Supported sizes for {@link InputCode} slots.
 */
export type InputCodeSize = "s" | "m" | "l";

/**
 * State for a single character slot in {@link InputCode}.
 */
export interface InputCodeSlotState {
  /** Character currently displayed in this slot, if any. */
  char: string | null;
  /** Whether this slot is currently focused/active. */
  isActive: boolean;
  /** Whether this slot should render the blinking caret. */
  hasFakeCaret: boolean;
}

/**
 * Context value shared by {@link InputCode} with its slot and group descendants.
 */
export interface InputCodeContextValue {
  /** Per-index slot states. */
  slots: InputCodeSlotState[];
  /** Slot size token. */
  size: InputCodeSize;
  /** Whether the code input is in an invalid state. */
  invalid: boolean;
  /** Whether the code input is disabled. */
  disabled: boolean;
  /** Whether the code input received focus via keyboard/Tab navigation. */
  isKeyboardFocused: boolean;
}

/**
 * React context carrying {@link InputCode} slot states and styling metadata.
 */
export const InputCodeContext =
  React.createContext<InputCodeContextValue | null>(null);

/**
 * Reads the nearest {@link InputCodeContext}. Throws if used outside {@link InputCode}.
 */
export function useInputCode(): InputCodeContextValue {
  const ctx = React.useContext(InputCodeContext);
  if (!ctx) {
    throw new Error(
      "InputCode subcomponents must be rendered inside <InputCode>.",
    );
  }
  return ctx;
}
