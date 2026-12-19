"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { ProgressContext } from "./progress-context";
import type { ProgressSize, ProgressVariant } from "./progress-context";
import { ProgressIndicator } from "./progress-indicator";
import { ProgressTrack } from "./progress-track";

const DEFAULT_MIN = 0;
const DEFAULT_MAX = 100;
const PERCENT_FACTOR = 100;

/**
 * Props accepted by {@link Progress}.
 */
export interface ProgressProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Current progress value. Omit or pass `null` for indeterminate progress. */
  value?: number | null;
  /** Minimum value. Defaults to `0`. */
  minValue?: number;
  /** Maximum value. Defaults to `100`. */
  maxValue?: number;
  /** Forces the indeterminate animation regardless of `value`. */
  isIndeterminate?: boolean;
  /** Track height size. Defaults to `"m"`. */
  size?: ProgressSize;
  /** Indicator color variant. Defaults to `"primary"`. */
  variant?: ProgressVariant;
  /** Optional custom format string for `aria-valuetext` and {@link ProgressValue}. */
  valueLabel?: string;
}

/**
 * Accessible progress bar supporting determinate percentages, indeterminate loading,
 * semantic color variants, and optional {@link ProgressLabel} / {@link ProgressValue} children.
 */
export function Progress({
  className,
  value,
  minValue = DEFAULT_MIN,
  maxValue = DEFAULT_MAX,
  isIndeterminate: isIndeterminateProp = false,
  size = "m",
  variant = "primary",
  valueLabel,
  children,
  ...props
}: ProgressProps) {
  const isIndeterminate =
    isIndeterminateProp || value === undefined || value === null;
  const span = maxValue - minValue || 1;
  const percentage = isIndeterminate
    ? undefined
    : Math.min(
        PERCENT_FACTOR,
        Math.max(0, ((value - minValue) / span) * PERCENT_FACTOR),
      );
  const valueText =
    valueLabel ??
    (percentage !== undefined ? `${Math.round(percentage)}%` : undefined);

  const contextValue = React.useMemo(
    () => ({ percentage, isIndeterminate, valueText, size, variant }),
    [percentage, isIndeterminate, valueText, size, variant],
  );

  return (
    <ProgressContext.Provider value={contextValue}>
      <div
        role="progressbar"
        data-slot="progress"
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
        aria-valuenow={isIndeterminate ? undefined : value}
        aria-valuetext={valueText}
        className={cn("gap-2 flex w-full flex-wrap items-center", className)}
        {...props}
      >
        {children}
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </div>
    </ProgressContext.Provider>
  );
}
