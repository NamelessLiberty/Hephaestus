"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"

import { useFloatingPosition } from "../../hooks/use-floating-position"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { useDropdown } from "./dropdown-context"
import type { DropdownAlign, DropdownSide } from "./dropdown-context"

const DEFAULT_OFFSET = 6

/**
 * Class-variance-authority definition for {@link DropdownContent}.
 * Always uses the canonical `.frost` translucent glass material.
 */
export const dropdownContentVariants = cva(
  "frost materialize-enter fixed z-[120] min-w-44 rounded-(--radius-md) p-1 text-foreground outline-none"
)

export interface DropdownContentProps extends React.ComponentPropsWithoutRef<"div"> {
  side?: DropdownSide
  align?: DropdownAlign
  offset?: number
  container?: Element | DocumentFragment | null
  anchorEl?: HTMLElement | null
}

/**
 * Portal-rendered frosted menu surface anchored to {@link DropdownTrigger} with
 * RTL-aware positioning, `transform-origin`, and APG keyboard menu navigation.
 */
export function DropdownContent({ className, side = "bottom", align = "start", offset = DEFAULT_OFFSET, container, anchorEl, style, children, onKeyDown, ...props }: DropdownContentProps) {
  const { open, triggerRef, contentRef } = useDropdown()
  const externalAnchorRef = React.useRef<HTMLElement | null>(null)
  externalAnchorRef.current = anchorEl ?? triggerRef.current
  const nearestTheme = useNearestTheme(anchorEl ?? triggerRef.current)
  const coords = useFloatingPosition({ open, triggerRef: externalAnchorRef, contentRef, side, align, offset })

  React.useEffect(() => {
    if (!open) return
    const raf = requestAnimationFrame(() => {
      const firstItem = contentRef.current?.querySelector<HTMLElement>('[role^="menuitem"]:not([disabled]):not([aria-disabled="true"])')
      firstItem?.focus()
    })
    return () => cancelAnimationFrame(raf)
  }, [open, contentRef])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    const items = Array.from(contentRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([disabled]):not([aria-disabled="true"])') ?? [])
    if (items.length === 0) return
    const currentIndex = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === "ArrowDown") {
      e.preventDefault()
      items[(currentIndex + 1) % items.length]?.focus()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      items[(currentIndex - 1 + items.length) % items.length]?.focus()
    } else if (e.key === "Home") {
      e.preventDefault()
      items[0]?.focus()
    } else if (e.key === "End") {
      e.preventDefault()
      items[items.length - 1]?.focus()
    }
  }

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={contentRef}
      role="menu"
      data-slot="dropdown-content"
      data-theme={nearestTheme}
      data-side={coords?.resolvedSide ?? side}
      data-align={align}
      onKeyDown={handleKeyDown}
      style={{
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        transformOrigin: coords?.transformOrigin,
        visibility: coords ? "visible" : "hidden",
        ...style,
      }}
      className={cn(dropdownContentVariants(), className)}
      {...props}
    >
      {children}
    </div>,
    container ?? document.body
  )
}
