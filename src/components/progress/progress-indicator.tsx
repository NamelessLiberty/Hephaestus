"use client";

import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { useProgress } from "./progress-context";

const progressIndicatorVariants = cva(
  "ease-out h-full rounded-full transition-[width] duration-200",
  {
    variants: {
      variant: {
        primary: "bg-(--color-primary-vibrant)",
        secondary: "bg-(--color-secondary-vibrant)",
        positive: "bg-(--color-positive-vibrant)",
        warning: "bg-(--color-warning-vibrant)",
        negative: "bg-(--color-negative-vibrant)",
        dim: "bg-(--color-dim-vibrant)",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

/**
 * Props accepted by {@link ProgressIndicator}.
 */
export type ProgressIndicatorProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Filled progress bar indicator rendered inside {@link ProgressTrack}.
 */
export function ProgressIndicator({
  className,
  style,
  ...props
}: ProgressIndicatorProps) {
  const { percentage, isIndeterminate, variant } = useProgress();

  return (
    <span
      data-slot="progress-indicator"
      className={cn(
        progressIndicatorVariants({ variant }),
        isIndeterminate && "animate-progress-indeterminate",
        className,
      )}
      style={
        isIndeterminate
          ? style
          : {
              ...style,
              width: `${percentage ?? 0}%`,
            }
      }
      {...props}
    />
  );
}
