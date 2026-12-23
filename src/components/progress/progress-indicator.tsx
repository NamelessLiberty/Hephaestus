"use client"

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { useProgress } from "./progress-context"

const progressIndicatorVariants = cva("ease-(--ease-expressive) h-full rounded-full transition-[width] duration-300", {
  variants: {
    variant: {
      primary: "bg-primary",
      secondary: "bg-secondary",
      positive: "bg-positive",
      warning: "bg-warning",
      negative: "bg-negative",
      dim: "bg-dim",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
})

/**
 * Props accepted by {@link ProgressIndicator}.
 */
export type ProgressIndicatorProps = React.ComponentPropsWithoutRef<"span">

/**
 * Filled progress bar indicator rendered inside {@link ProgressTrack}.
 */
export function ProgressIndicator({ className, style, ...props }: ProgressIndicatorProps) {
  const { percentage, isIndeterminate, variant } = useProgress()

  return (
    <span
      data-slot="progress-indicator"
      className={cn(progressIndicatorVariants({ variant }), isIndeterminate && "animate-progress-indeterminate", className)}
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
  )
}
