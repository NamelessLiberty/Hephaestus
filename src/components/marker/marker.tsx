import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

export const markerVariants = cva("gap-1.5 px-2.5 py-0.5 text-xs font-medium inline-flex items-center rounded-full border transition-colors", {
  variants: {
    variant: {
      default: "border-border bg-surface text-foreground",
      primary: "border-primary/30 bg-primary/15 text-primary",
      positive: "border-positive/30 bg-positive/15 text-positive",
      warning: "border-warning/30 bg-warning/15 text-warning",
      destructive: "border-negative/30 bg-negative/15 text-negative",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface MarkerProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof markerVariants> {}

export function Marker({ className, variant = "default", ...props }: MarkerProps) {
  return <span data-slot="marker" className={cn(markerVariants({ variant, className }))} {...props} />
}

export type MarkerIconProps = React.HTMLAttributes<HTMLSpanElement>

export function MarkerIcon({ className, ...props }: MarkerIconProps) {
  return <span data-slot="marker-icon" className={cn("[&_svg]:size-3.5 inline-flex shrink-0 items-center", className)} {...props} />
}

export type MarkerContentProps = React.HTMLAttributes<HTMLSpanElement>

export function MarkerContent({ className, ...props }: MarkerContentProps) {
  return <span data-slot="marker-content" className={cn("truncate", className)} {...props} />
}
