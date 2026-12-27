"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { useFocusTrap } from "../../hooks/use-focus-trap"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { IconX } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Button } from "../button/button"
import { useSheet } from "./sheet-context"
import type { SheetEffect, SheetSide, SheetSize } from "./sheet-context"

/**
 * Class-variance-authority definition for {@link SheetContent}.
 * Uses `.frost-heavy` translucent glass by default with logical RTL side edges.
 */
export const sheetContentVariants = cva("frost-heavy materialize-enter text-sm fixed z-50 flex flex-col text-foreground transition-transform duration-200 ease-[var(--ease-spring)] outline-none motion-reduce:transition-none", {
  variants: {
    side: {
      right: "inset-y-0 end-0 h-full border-s border-frost-border",
      left: "inset-y-0 start-0 h-full border-e border-frost-border",
      top: "inset-x-0 top-0 w-full border-b border-frost-border",
      bottom: "inset-x-0 bottom-0 w-full border-t border-frost-border",
    },
    size: { s: "", m: "", l: "", xl: "", full: "" },
    effect: {
      frost: "frost-heavy",
      none: "frost-heavy",
    },
    variant: {
      default: "",
      floating: "m-2 rounded-(--radius-lg) border border-frost-border",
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
    effect: "frost",
    variant: "default",
  },
})

export type SheetContentProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof sheetContentVariants> & {
    side?: SheetSide
    size?: SheetSize
    effect?: SheetEffect
    variant?: "default" | "floating"
    showCloseButton?: boolean
    closeOnBackdropClick?: boolean
    closeOnEscape?: boolean
    overlayClassName?: string
    container?: Element | DocumentFragment | null
  }

/**
 * Portal-rendered frosted slide-over panel with focus trap & restoration,
 * Escape dismissal, RTL logical edges, localized close label, and body scroll lock.
 */
export function SheetContent({
  className,
  side = "right",
  size = "m",
  effect = "frost",
  variant = "default",
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  overlayClassName,
  container,
  children,
  ...props
}: SheetContentProps) {
  const { open, setOpen, titleId, descriptionId } = useSheet()
  const { t } = useHephaestusI18n()
  const panelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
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

  useFocusTrap({ active: open, containerRef: panelRef })
  const nearestTheme = useNearestTheme()

  if (!open || typeof document === "undefined") return null

  const portalTarget = container ?? document.body
  const isContained = portalTarget !== document.body

  return createPortal(
    <div data-slot="sheet-portal" data-theme={nearestTheme} className={cn("inset-0 z-50", isContained ? "absolute overflow-hidden rounded-[inherit]" : "fixed")}>
      <div
        aria-hidden="true"
        data-slot="sheet-overlay"
        onClick={closeOnBackdropClick ? () => setOpen(false) : undefined}
        className={cn("inset-0 bg-(--frost-scrim) transition-opacity duration-150 motion-reduce:transition-none", isContained ? "absolute" : "fixed", overlayClassName)}
      />

      <div
        ref={panelRef}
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
          <Button variant="ghost" size="xs" iconOnly aria-label={t("sheet.close")} onClick={() => setOpen(false)} className="touch-target end-4 top-4 absolute text-muted-foreground hover:text-foreground">
            <IconX aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </div>,
    portalTarget
  )
}
