"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"

import { useFloatingPosition } from "../../hooks/use-floating-position"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { usePopover } from "./popover-context"
import type { PopoverAlign, PopoverSide } from "./popover-context"

const DEFAULT_OFFSET = 8

/**
 * Class-variance-authority definition for {@link PopoverContent}.
 * Always uses the canonical `.frost` translucent glass material.
 */
export const popoverContentVariants = cva(
  "frost materialize-enter fixed z-[120] flex w-72 flex-col gap-3 rounded-(--radius-md) p-4 text-sm text-foreground outline-none"
)

export type PopoverContentProps = React.ComponentPropsWithoutRef<"div"> & {
  side?: PopoverSide
  align?: PopoverAlign
  offset?: number
}

/**
 * Portal-rendered frosted floating panel anchored to {@link PopoverTrigger}.
 */
export function PopoverContent({ className, side = "bottom", align = "center", offset = DEFAULT_OFFSET, style, children, ...props }: PopoverContentProps) {
  const { open, triggerRef, contentRef, contentId } = usePopover()
  const nearestTheme = useNearestTheme(triggerRef.current)
  const coords = useFloatingPosition({ open, triggerRef, contentRef, side, align, offset })

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={contentRef}
      id={contentId}
      role="dialog"
      data-slot="popover-content"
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
      className={cn(popoverContentVariants(), className)}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
}
