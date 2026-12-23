"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

interface HoverCardContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  contentId: string
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(null)

export interface HoverCardProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}

/**
 * Frosted hover/focus preview card supporting both pointer hover and keyboard focus,
 * plus `Escape` dismissal.
 */
export function HoverCard({ open: openProp, defaultOpen = false, onOpenChange, children }: HoverCardProps) {
  const [internal, setInternal] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : internal
  const contentId = React.useId()

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternal(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange]
  )

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, setOpen])

  return (
    <HoverCardContext.Provider value={{ open, setOpen, contentId }}>
      <div
        data-slot="hover-card"
        className="relative inline-block"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
        }}
      >
        {children}
      </div>
    </HoverCardContext.Provider>
  )
}

export type HoverCardTriggerProps = React.HTMLAttributes<HTMLSpanElement>

export function HoverCardTrigger({ className, ...props }: HoverCardTriggerProps) {
  const ctx = React.useContext(HoverCardContext)
  return (
    <span
      data-slot="hover-card-trigger"
      aria-describedby={ctx?.open ? ctx.contentId : undefined}
      className={cn("inline-flex cursor-pointer", className)}
      {...props}
    />
  )
}

export type HoverCardContentProps = React.HTMLAttributes<HTMLDivElement>

export function HoverCardContent({ className, ...props }: HoverCardContentProps) {
  const ctx = React.useContext(HoverCardContext)
  if (!ctx?.open) return null

  return (
    <div
      id={ctx.contentId}
      role="region"
      data-slot="hover-card-content"
      className={cn("frost materialize-enter absolute start-0 top-full z-50 mt-2 w-64 rounded-(--radius-md) p-3.5 text-sm text-foreground", className)}
      {...props}
    />
  )
}
