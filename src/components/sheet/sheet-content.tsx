"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { IconX } from "../../icons"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { Button } from "../button/button"
import { useSheet } from "./sheet-context"
import type { SheetEffect, SheetSide, SheetSize } from "./sheet-context"

/**
 * Class-variance-authority definition for {@link SheetContent}.
 */
export const sheetContentVariants = cva(["fixed z-50 flex flex-col border-(--border) bg-(--surface) text-sm text-(--foreground) shadow-(--shadow-lg) outline-none", "transition-transform duration-200 ease-out alert-enter"].join(" "), {
  variants: {
    side: {
      right: "inset-y-0 end-0 h-full border-s",
      left: "inset-y-0 start-0 h-full border-e",
      top: "inset-x-0 top-0 w-full border-b",
      bottom: "inset-x-0 bottom-0 w-full border-t",
    },
    size: {
      s: "",
      m: "",
      l: "",
      xl: "",
      full: "",
    },
    effect: {
      none: "",
      frost: "border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
      blur: "bg-[color-mix(in_srgb,var(--surface)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
    },
    variant: {
      default: "",
      floating: "m-2 rounded-(--radius-lg) border shadow-(--shadow-md)",
    },
  },
  compoundVariants: [
    { side: "right", variant: "floating", className: "h-[calc(100%-1rem)]" },
    { side: "left", variant: "floating", className: "h-[calc(100%-1rem)]" },
    { side: "top", variant: "floating", className: "w-[calc(100%-1rem)]" },
    { side: "bottom", variant: "floating", className: "w-[calc(100%-1rem)]" },
    { side: "right", size: "s", className: "sm:max-w-xs w-3/4" },
    { side: "right", size: "m", className: "sm:max-w-sm w-3/4" },
    { side: "right", size: "l", className: "sm:max-w-md w-3/4" },
    { side: "right", size: "xl", className: "sm:max-w-lg w-3/4" },
    { side: "right", size: "full", className: "w-full" },
    { side: "left", size: "s", className: "sm:max-w-xs w-3/4" },
    { side: "left", size: "m", className: "sm:max-w-sm w-3/4" },
    { side: "left", size: "l", className: "sm:max-w-md w-3/4" },
    { side: "left", size: "xl", className: "sm:max-w-lg w-3/4" },
    { side: "left", size: "full", className: "w-full" },
    { side: "top", size: "s", className: "max-h-[30vh]" },
    { side: "top", size: "m", className: "max-h-[45vh]" },
    { side: "top", size: "l", className: "max-h-[65vh]" },
    { side: "top", size: "xl", className: "max-h-[85vh]" },
    { side: "top", size: "full", className: "h-full" },
    { side: "bottom", size: "s", className: "max-h-[30vh]" },
    { side: "bottom", size: "m", className: "max-h-[45vh]" },
    { side: "bottom", size: "l", className: "max-h-[65vh]" },
    { side: "bottom", size: "xl", className: "max-h-[85vh]" },
    { side: "bottom", size: "full", className: "h-full" },
  ],
  defaultVariants: {
    side: "right",
    size: "m",
    effect: "none",
    variant: "default",
  },
})

/**
 * Props accepted by {@link SheetContent}.
 */
export type SheetContentProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof sheetContentVariants> & {
    /** Edge from which the sheet slides in. Defaults to `"right"`. */
    side?: SheetSide
    /** Width/height preset. Defaults to `"m"`. */
    size?: SheetSize
    /** Surface glass/blur effect. Defaults to `"none"`. */
    effect?: SheetEffect
    /** Surface layout preset (`"default"` or `"floating"`). Defaults to `"default"`. */
    variant?: "default" | "floating"
    /** Renders the top-end close button. Defaults to `true`. */
    showCloseButton?: boolean
    /** Closes the sheet when clicking the backdrop overlay. Defaults to `true`. */
    closeOnBackdropClick?: boolean
    /** Closes the sheet when pressing Escape. Defaults to `true`. */
    closeOnEscape?: boolean
    /** Optional classes for the backdrop overlay. */
    overlayClassName?: string
    /** Optional portal container. When set to an element other than `document.body`, the sheet positions itself `absolute` inside that container. */
    container?: Element | DocumentFragment | null
  }

/**
 * Portal-rendered slide-over panel with backdrop blur, keyboard Escape handling, and body scroll lock.
 */
export function SheetContent({ className, side = "right", size = "m", effect = "none", variant = "default", showCloseButton = true, closeOnBackdropClick = true, closeOnEscape = true, overlayClassName, container, children, ...props }: SheetContentProps) {
  const { open, setOpen, titleId, descriptionId } = useSheet()

  React.useEffect(() => {
    if (!open) {
      return
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === "Escape") {
        event.stopPropagation()
        setOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, closeOnEscape, setOpen])

  const nearestTheme = useNearestTheme()

  if (!open || typeof document === "undefined") {
    return null
  }

  const portalTarget = container ?? document.body
  const isContained = portalTarget !== document.body

  return createPortal(
    <div data-slot="sheet-portal" data-theme={nearestTheme} className={cn("inset-0 z-50", isContained ? "absolute overflow-hidden rounded-[inherit]" : "fixed")}>
      <div aria-hidden="true" data-slot="sheet-overlay" onClick={closeOnBackdropClick ? () => setOpen(false) : undefined} className={cn("inset-0 bg-black/50 [[data-theme=light]_&]:bg-black/15 backdrop-blur-xs transition-opacity duration-150", isContained ? "absolute" : "fixed", overlayClassName)} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-slot="sheet-content"
        data-side={side}
        data-size={size}
        className={cn(sheetContentVariants({ side, size, effect, variant }), isContained && "absolute", className)}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <Button variant="ghost" size="xs" iconOnly aria-label="Close sheet" onClick={() => setOpen(false)} className="end-4 top-4 absolute text-(--color-grey-vibrant) hover:text-(--foreground)">
            <IconX aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </div>,
    portalTarget
  )
}
