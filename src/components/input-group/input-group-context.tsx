"use client";

import * as React from "react";

/**
 * Supported sizes for {@link InputGroup}.
 */
export type InputGroupSize = "s" | "m" | "l";

/**
 * Supported surface effects for {@link InputGroup}.
 */
export type InputGroupEffect = "none" | "frost" | "blur";

/**
 * Context value shared by {@link InputGroup} with its addon and control children.
 */
export interface InputGroupContextValue {
  /** Group size token. */
  size: InputGroupSize;
  /** Whether the group is disabled. */
  disabled: boolean;
  /** Whether the group is invalid. */
  invalid: boolean;
}

/**
 * React context carrying {@link InputGroup} layout metadata.
 */
export const InputGroupContext =
  React.createContext<InputGroupContextValue | null>(null);

/**
 * Reads the nearest {@link InputGroupContext}, or returns `null` when used standalone.
 */
export function useInputGroup(): InputGroupContextValue | null {
  return React.useContext(InputGroupContext);
}
