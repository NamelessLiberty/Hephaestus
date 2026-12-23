"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { useFloatingPosition } from "../../hooks/use-floating-position"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { useDropdownSub } from "./dropdown-context"
import { dropdownContentVariants } from "./dropdown-content"

const SUBMENU_GAP = 4

export type DropdownSubContentProps = React.ComponentPropsWithoutRef<"div">

/**
 * Portal-rendered frosted submenu panel anchored logically beside {@link DropdownSubTrigger}.
 */
export function DropdownSubContent({ className, style, children, ...props }: DropdownSubContentProps) {
  const { open, setOpen, cancelClose, scheduleClose, subTriggerRef } = useDropdownSub()
  const nearestTheme = useNearestTheme(subTriggerRef.current)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const coords = useFloatingPosition({
    open,
    triggerRef: subTriggerRef,
    contentRef,
    side: "end",
    align: "start",
    offset: SUBMENU_GAP,
  })

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={contentRef}
      role="menu"
      data-slot="dropdown-sub-content"
      data-theme={nearestTheme}
      onMouseEnter={() => (cancelClose ? cancelClose() : setOpen(true))}
      onMouseLeave={() => (scheduleClose ? scheduleClose() : setOpen(false))}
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
    document.body
  )
}
