"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { useFocusTrap } from "../../hooks/use-focus-trap"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { useDialog } from "./dialog-context"
import type { DialogEffect, DialogSize } from "./dialog-context"

/**
 * Class-variance-authority definition for {@link DialogContent} surface styling.
 * Always uses the canonical `.frost-heavy` translucent glass material by default.
 */
export const dialogContentVariants = cva(
  "frost-heavy materialize-enter relative z-10 flex w-full flex-col gap-3 rounded-(--radius-md) p-5 text-foreground outline-none max-h-[90dvh] overflow-y-auto scrollbar scrollbar-thin",
  {
    variants: {
      size: {
        xs: "max-w-[16rem]",
        s: "max-w-[20rem]",
        m: "max-w-[26rem]",
        l: "max-w-[32rem]",
        xl: "max-w-[40rem]",
      },
      effect: {
        frost: "frost-heavy",
        blur: "frost",
        none: "frost-heavy",
      },
    },
    defaultVariants: {
      size: "m",
      effect: "frost",
    },
  }
)

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof dialogContentVariants> {
  /** Maximum width preset of the dialog panel. Defaults to `"m"`. */
  size?: DialogSize
  /** Surface glass effect. Defaults to `"frost"`. */
  effect?: DialogEffect
  /** Optional class names applied to the backdrop overlay. */
  overlayClassName?: string
  /** Optional element ref to receive initial focus on open. */
  initialFocusRef?: React.RefObject<HTMLElement | null>
  /** Ref forwarded to the dialog panel `<div>` element. */
  ref?: React.Ref<HTMLDivElement>
}

function useDialogEffects({ open, closeOnEscape, onClose }: { open: boolean; closeOnEscape: boolean; onClose: () => void }) {
  React.useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === "Escape") {
        event.stopPropagation()
        onClose()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, closeOnEscape, onClose])
}

/**
 * Portal-rendered modal panel for {@link Dialog} with frosted glass surface,
 * focus trap & restoration, `Escape` dismissal, backdrop scrim, and body scroll lock.
 */
export function DialogContent({ className, overlayClassName, size = "m", effect = "frost", initialFocusRef, children, ref, ...props }: DialogContentProps) {
  const { open, setOpen, closeOnBackdropClick, closeOnEscape, titleId, descriptionId } = useDialog()
  const anchorRef = React.useRef<HTMLSpanElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const [portalTarget, setPortalTarget] = React.useState<Element | null>(null)

  React.useEffect(() => {
    const parentDialog = anchorRef.current?.closest('[role="dialog"]')
    setPortalTarget(parentDialog ?? document.body)
  }, [])

  const handleClose = React.useCallback(() => setOpen(false), [setOpen])
  useDialogEffects({ open, closeOnEscape, onClose: handleClose })
  useFocusTrap({ active: open, containerRef: panelRef, initialFocusRef })
  const nearestTheme = useNearestTheme()

  const assignRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      panelRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
    },
    [ref]
  )

  return (
    <>
      <span ref={anchorRef} hidden />
      {portalTarget && open
        ? createPortal(
            <div data-slot="dialog-portal" data-theme={nearestTheme} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <div
                aria-hidden="true"
                data-slot="dialog-overlay"
                className={cn("fixed inset-0 bg-(--frost-scrim) transition-opacity duration-200 motion-reduce:transition-none", overlayClassName)}
                onClick={closeOnBackdropClick ? handleClose : undefined}
              />

              <div
                ref={assignRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                data-slot="dialog-content"
                data-size={size}
                className={cn(dialogContentVariants({ size, effect }), className)}
                {...props}
              >
                {children}
              </div>
            </div>,
            portalTarget
          )
        : null}
    </>
  )
}
