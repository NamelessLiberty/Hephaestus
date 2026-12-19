"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useProgress } from "./progress-context";

/**
 * Props accepted by {@link ProgressValue}.
 */
export interface ProgressValueProps extends Omit<
  React.ComponentPropsWithoutRef<"span">,
  "children"
> {
  /** Optional formatter receiving the computed percentage text. */
  children?: (valueText: string) => React.ReactNode;
}

/**
 * Formatted percentage readout aligned to the inline end of {@link Progress}.
 */
export function ProgressValue({
  className,
  children,
  ...props
}: ProgressValueProps) {
  const { valueText } = useProgress();

  return (
    <span
      data-slot="progress-value"
      className={cn(
        "text-sm ms-auto font-mono text-(--color-grey-vibrant) tabular-nums",
        className,
      )}
      {...props}
    >
      {children && valueText !== undefined ? children(valueText) : valueText}
    </span>
  );
}
