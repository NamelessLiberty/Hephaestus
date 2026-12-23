"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { useFloatingPosition } from "../../hooks/use-floating-position"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { useTooltip } from "./tooltip-context"
import type { TooltipAlign, TooltipSide, TooltipVariant } from "./tooltip-context"

const DEFAULT_OFFSET = 8

/**
 * Class-variance-authority definition for {@link TooltipContent}.
 * Uses `.frost` translucent glass material consistently across variants.
 */
export const tooltipContentVariants = cva(
  "frost materialize-enter pointer-events-none fixed z-[10050] inline-flex w-fit max-w-xs items-center gap-1.5 rounded-(--radius-md) px-3 py-1.5 text-xs font-medium text-foreground",
  {
    variants: {
      variant: {
        inverted: "frost-heavy font-semibold",
        default: "frost",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export type TooltipContentProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof tooltipContentVariants> & {
    side?: TooltipSide
    align?: TooltipAlign
    offset?: number
    variant?: TooltipVariant
    showArrow?: boolean
  }

/**
 * Portal-rendered frosted tooltip bubble anchored to {@link TooltipTrigger}.
 */
export function TooltipContent({ className, side = "top", align = "center", offset = DEFAULT_OFFSET, variant = "default", showArrow: _showArrow = true, style, children, ...props }: TooltipContentProps) {
  const { open, triggerRef, tooltipId } = useTooltip()
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const coords = useFloatingPosition({ open, triggerRef, contentRef, side, align, offset })
  const nearestTheme = useNearestTheme(triggerRef.current)

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={contentRef}
      id={tooltipId}
      role="tooltip"
      data-slot="tooltip-content"
      data-theme={nearestTheme}
      data-side={coords?.resolvedSide ?? side}
      data-align={align}
      style={{
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        transformOrigin: coords?.transformOrigin,
        visibility: coords !== null ? "visible" : "hidden",
        ...style,
      }}
      className={cn(tooltipContentVariants({ variant }), className)}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
}
