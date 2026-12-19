"use client";

import * as React from "react";

/**
 * Supported sizes for {@link Progress}.
 */
export type ProgressSize = "s" | "m" | "l";

/**
 * Supported semantic color variants for {@link Progress}.
 */
export type ProgressVariant =
  "primary" | "secondary" | "positive" | "warning" | "negative" | "dim";

/**
 * Context value shared by {@link Progress} with its track, indicator, label, and value descendants.
 */
export interface ProgressContextValue {
  /** Computed percentage between `0` and `100`, or `undefined` when indeterminate. */
  percentage: number | undefined;
  /** Whether the progress bar is in an indeterminate loading state. */
  isIndeterminate: boolean;
  /** Formatted percentage string (e.g. `"65%"`). */
  valueText: string | undefined;
  /** Track size token. */
  size: ProgressSize;
  /** Indicator color variant. */
  variant: ProgressVariant;
}

/**
 * React context carrying {@link Progress} state and styling metadata.
 */
export const ProgressContext = React.createContext<ProgressContextValue | null>(
  null,
);

/**
 * Reads the nearest {@link ProgressContext}. Throws if used outside {@link Progress}.
 */
export function useProgress(): ProgressContextValue {
  const ctx = React.useContext(ProgressContext);
  if (!ctx) {
    throw new Error(
      "Progress subcomponents must be rendered inside <Progress>.",
    );
  }
  return ctx;
}
