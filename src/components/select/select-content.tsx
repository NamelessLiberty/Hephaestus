"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"

import { useFloatingPosition } from "../../hooks/use-floating-position"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { cn } from "../../lib/utils"
import { useSelect } from "./select-context"

const DEFAULT_OFFSET = 6

/**
 * Class-variance-authority definition for {@link SelectContent}.
 * Always uses the canonical `.frost` translucent glass material.
 */
export const selectContentVariants = cva("frost materialize-enter max-h-72 p-1 scrollbar fixed z-[160] scrollbar-thin overflow-y-auto rounded-(--radius-md) text-foreground outline-none")

export interface SelectContentProps extends React.ComponentPropsWithoutRef<"div"> {
  offset?: number
}

/**
 * Portal-rendered frosted listbox panel anchored to {@link SelectTrigger}
 * with APG keyboard navigation (ArrowUp/Down, Home/End, Escape).
 */
export function SelectContent({ className, offset = DEFAULT_OFFSET, style, children, onKeyDown, ...props }: SelectContentProps) {
  const { open, multiple, triggerRef, contentRef } = useSelect()
  const coords = useFloatingPosition({ open, triggerRef, contentRef, side: "bottom", align: "start", offset })
  const nearestTheme = useNearestTheme(triggerRef.current)

  React.useLayoutEffect(() => {
    if (!open) return
    const selectedEl = contentRef.current?.querySelector<HTMLElement>("[data-selected=true]")
    selectedEl?.scrollIntoView({ block: "center" })
  }, [open, contentRef])

  React.useEffect(() => {
    if (!open) return
    const raf = requestAnimationFrame(() => {
      const target = contentRef.current?.querySelector<HTMLElement>('[role="option"][data-selected=true]:not([aria-disabled="true"])') ?? contentRef.current?.querySelector<HTMLElement>('[role="option"]:not([aria-disabled="true"])')
      target?.focus()
    })
    return () => cancelAnimationFrame(raf)
  }, [open, contentRef])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    const options = Array.from(contentRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [])
    if (options.length === 0) return
    const idx = options.indexOf(document.activeElement as HTMLElement)
    if (e.key === "ArrowDown") {
      e.preventDefault()
      options[(idx + 1) % options.length]?.focus()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      options[(idx - 1 + options.length) % options.length]?.focus()
    } else if (e.key === "Home") {
      e.preventDefault()
      options[0]?.focus()
    } else if (e.key === "End") {
      e.preventDefault()
      options[options.length - 1]?.focus()
    }
  }

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={contentRef}
      role="listbox"
      aria-multiselectable={multiple || undefined}
      data-slot="select-content"
      data-theme={nearestTheme}
      onKeyDown={handleKeyDown}
      style={{
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        minWidth: coords?.minWidth,
        transformOrigin: coords?.transformOrigin,
        visibility: coords ? "visible" : "hidden",
        ...style,
      }}
      className={cn(selectContentVariants(), className)}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
}

SelectContent.displayName = "SelectContent"
