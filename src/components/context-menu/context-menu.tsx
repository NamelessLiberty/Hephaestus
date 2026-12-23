"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { IconCheck, IconChevronRight } from "../../icons"
import { cn } from "../../lib/utils"

interface ContextMenuContextValue {
  open: boolean
  position: { x: number; y: number }
  openAt: (x: number, y: number, triggerEl?: HTMLElement | null) => void
  close: () => void
  triggerRef: React.RefObject<HTMLElement | null>
}

const ContextMenuContext = React.createContext<ContextMenuContextValue | null>(null)
const ContextMenuSubContext = React.createContext<{ open: boolean; setOpen: (o: boolean) => void } | null>(null)

const VIEWPORT_PADDING = 8
const KEYBOARD_MENU_OFFSET_X = 8
const KEYBOARD_MENU_OFFSET_Y = 4

export interface ContextMenuProps {
  children?: React.ReactNode
}

export function ContextMenu({ children }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false)
  const [position, setPosition] = React.useState({ x: 0, y: 0 })
  const triggerRef = React.useRef<HTMLElement | null>(null)

  const openAt = React.useCallback((x: number, y: number, triggerEl?: HTMLElement | null) => {
    if (triggerEl) triggerRef.current = triggerEl
    setPosition({ x, y })
    setOpen(true)
  }, [])

  const close = React.useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        close()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as HTMLElement)?.closest?.("[data-slot=context-menu-content]")) {
        setOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onPointer)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onPointer)
    }
  }, [open, close])

  return <ContextMenuContext.Provider value={{ open, position, openAt, close, triggerRef }}>{children}</ContextMenuContext.Provider>
}

export type ContextMenuTriggerProps = React.HTMLAttributes<HTMLDivElement>

export function ContextMenuTrigger({ onContextMenu, onKeyDown, children, ...props }: ContextMenuTriggerProps) {
  const ctx = React.useContext(ContextMenuContext)
  return (
    <div
      data-slot="context-menu-trigger"
      onContextMenu={(e) => {
        e.preventDefault()
        ctx?.openAt(e.clientX, e.clientY, e.currentTarget)
        onContextMenu?.(e)
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault()
          const rect = e.currentTarget.getBoundingClientRect()
          ctx?.openAt(rect.left + KEYBOARD_MENU_OFFSET_X, rect.bottom + KEYBOARD_MENU_OFFSET_Y, e.currentTarget)
        }
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export type ContextMenuContentProps = React.HTMLAttributes<HTMLDivElement>

export function ContextMenuContent({ className, style, onKeyDown, ...props }: ContextMenuContentProps) {
  const ctx = React.useContext(ContextMenuContext)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const nearestTheme = useNearestTheme(ctx?.triggerRef.current)
  const [coords, setCoords] = React.useState<{ x: number; y: number } | null>(null)

  React.useLayoutEffect(() => {
    if (!ctx?.open || !contentRef.current) {
      setCoords(null)
      return
    }
    const rect = contentRef.current.getBoundingClientRect()
    const x = Math.max(VIEWPORT_PADDING, Math.min(ctx.position.x, window.innerWidth - rect.width - VIEWPORT_PADDING))
    const y = Math.max(VIEWPORT_PADDING, Math.min(ctx.position.y, window.innerHeight - rect.height - VIEWPORT_PADDING))
    setCoords({ x, y })
  }, [ctx?.open, ctx?.position])

  React.useEffect(() => {
    if (!ctx?.open) return
    const raf = requestAnimationFrame(() => {
      const first = contentRef.current?.querySelector<HTMLElement>('[role^="menuitem"]:not([disabled])')
      first?.focus()
    })
    return () => cancelAnimationFrame(raf)
  }, [ctx?.open])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    const items = Array.from(contentRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([disabled])') ?? [])
    if (items.length === 0) return
    const idx = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === "ArrowDown") {
      e.preventDefault()
      items[(idx + 1) % items.length]?.focus()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      items[(idx - 1 + items.length) % items.length]?.focus()
    } else if (e.key === "Home") {
      e.preventDefault()
      items[0]?.focus()
    } else if (e.key === "End") {
      e.preventDefault()
      items[items.length - 1]?.focus()
    }
  }

  if (!ctx?.open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={contentRef}
      role="menu"
      data-slot="context-menu-content"
      data-theme={nearestTheme}
      onKeyDown={handleKeyDown}
      style={{
        position: "fixed",
        left: coords?.x ?? ctx.position.x,
        top: coords?.y ?? ctx.position.y,
        visibility: coords ? "visible" : "hidden",
        ...style,
      }}
      className={cn("frost materialize-enter z-[120] min-w-44 rounded-(--radius-md) p-1 text-sm text-foreground outline-none", className)}
      {...props}
    />,
    document.body
  )
}

export interface ContextMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean
  variant?: "default" | "destructive"
}

export function ContextMenuItem({ inset, variant = "default", className, onClick, ...props }: ContextMenuItemProps) {
  const ctx = React.useContext(ContextMenuContext)
  return (
    <button
      type="button"
      role="menuitem"
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      onClick={(e) => {
        onClick?.(e)
        ctx?.close()
      }}
      className={cn(
        "touch-target pressable flex w-full items-center gap-2 rounded-(--radius-sm) px-2.5 py-1.5 text-start text-sm text-foreground outline-none transition-colors hover:bg-accent focus-visible:bg-accent disabled:pointer-events-none disabled:opacity-50 data-[inset=true]:ps-7 data-[variant=destructive]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

export function ContextMenuGroup(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="group" data-slot="context-menu-group" {...props} />
}

export function ContextMenuLabel({ inset, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { inset?: boolean }) {
  return <div data-slot="context-menu-label" data-inset={inset} className={cn("text-vibrant-muted px-2.5 py-1 text-xs font-semibold data-[inset=true]:ps-7", className)} {...props} />
}

export function ContextMenuSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" data-slot="context-menu-separator" className={cn("-mx-1 my-1 h-px bg-border-subtle", className)} {...props} />
}

export function ContextMenuShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="context-menu-shortcut" className={cn("text-vibrant-muted ms-auto text-xs tracking-widest", className)} {...props} />
}

export function ContextMenuSub({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <ContextMenuSubContext.Provider value={{ open, setOpen }}>
      <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        {children}
      </div>
    </ContextMenuSubContext.Provider>
  )
}

export function ContextMenuSubTrigger({ inset, className, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { inset?: boolean }) {
  const sub = React.useContext(ContextMenuSubContext)
  return (
    <div
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={sub?.open ?? false}
      tabIndex={-1}
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn("touch-target flex cursor-default items-center rounded-(--radius-sm) px-2.5 py-1.5 text-sm select-none hover:bg-accent focus-visible:bg-accent data-[inset=true]:ps-7", className)}
      {...props}
    >
      {children}
      <IconChevronRight className="rtl-flip ms-auto size-4" aria-hidden="true" />
    </div>
  )
}

export function ContextMenuSubContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const sub = React.useContext(ContextMenuSubContext)
  if (!sub?.open) return null
  return <div role="menu" data-slot="context-menu-sub-content" className={cn("frost materialize-enter absolute start-full top-0 z-[130] ms-1 min-w-40 rounded-(--radius-md) p-1 text-sm text-foreground", className)} {...props} />
}

export function ContextMenuCheckboxItem({ checked, className, children, ...props }: ContextMenuItemProps & { checked?: boolean }) {
  return (
    <ContextMenuItem role="menuitemcheckbox" aria-checked={Boolean(checked)} className={cn("pe-7", className)} {...props}>
      <span className="flex size-4 items-center justify-center">{checked ? <IconCheck className="size-4 text-primary" aria-hidden="true" /> : null}</span>
      {children}
    </ContextMenuItem>
  )
}
