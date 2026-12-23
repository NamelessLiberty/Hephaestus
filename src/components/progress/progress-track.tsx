"use client"

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { useProgress } from "./progress-context"

const progressTrackVariants = cva("relative flex w-full items-center overflow-hidden rounded-full bg-(--surface-well-control)", {
  variants: {
    size: {
      s: "h-1.5",
      m: "h-2.5",
      l: "h-3.5",
    },
  },
  defaultVariants: {
    size: "m",
  },
})

/**
 * Props accepted by {@link ProgressTrack}.
 */
export type ProgressTrackProps = React.ComponentPropsWithoutRef<"span">

/**
 * Background track container for {@link ProgressIndicator}.
 */
export function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  const { size } = useProgress()

  return <span data-slot="progress-track" className={cn(progressTrackVariants({ size }), className)} {...props} />
}
