"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link ProgressLabel}.
 */
export type ProgressLabelProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Descriptive label rendered alongside {@link Progress}.
 */
export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <span
      data-slot="progress-label"
      className={cn("text-sm font-medium text-(--foreground)", className)}
      {...props}
    />
  );
}
