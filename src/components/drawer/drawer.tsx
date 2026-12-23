"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { useFocusTrap } from "../../hooks/use-focus-trap"
import { useNearestTheme } from "../../hooks/use-nearest-theme"
import { IconX } from "../../icons"
import { computePointerVelocity, DECELERATION_SNAPPY, projectMomentum, pushPointerSample, rubberband } from "../../lib/physics"
import type { PointerSample } from "../../lib/physics"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Button } from "../button/button"

interface DrawerContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  titleId: string
  descriptionId: string
}

const DrawerContext = React.createContext<DrawerContextValue | null>(null)
const DISMISS_DISTANCE_PX = 96
const DISMISS_VELOCITY_PX = 600
const FALLBACK_PANEL_SIZE_PX = 320

export interface DrawerProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}

export function Drawer({ open: openProp, defaultOpen = false, onOpenChange, children }: DrawerProps) {
  const [internal, setInternal] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : internal
  const titleId = React.useId()
  const descriptionId = React.useId()

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternal(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange]
  )

  return <DrawerContext.Provider value={{ open, setOpen, titleId, descriptionId }}>{children}</DrawerContext.Provider>
}

export type DrawerTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>

export function DrawerTrigger({ onClick, ...props }: DrawerTriggerProps) {
  const ctx = React.useContext(DrawerContext)
  return (
    <button
      type="button"
      data-slot="drawer-trigger"
      aria-expanded={ctx?.open ?? false}
      onClick={(e) => {
        ctx?.setOpen(true)
        onClick?.(e)
      }}
      {...props}
    />
  )
}

export type DrawerCloseProps = React.ButtonHTMLAttributes<HTMLButtonElement>

export function DrawerClose({ onClick, ...props }: DrawerCloseProps) {
  const ctx = React.useContext(DrawerContext)
  return (
    <button
      type="button"
      data-slot="drawer-close"
      onClick={(e) => {
        ctx?.setOpen(false)
        onClick?.(e)
      }}
      {...props}
    />
  )
}

export interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Edge from which the drawer enters. Supports logical `start`/`end` plus `bottom`/`top`. */
  side?: "bottom" | "top" | "left" | "right" | "start" | "end"
  showCloseButton?: boolean
}

export function DrawerContent({ side = "bottom", showCloseButton = false, className, style, children, ...props }: DrawerContentProps) {
  const ctx = React.useContext(DrawerContext)
  const { t, isRtl } = useHephaestusI18n()
  const panelRef = React.useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = React.useState(false)
  const [dragOffset, setDragOffset] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const dragRef = React.useRef<{ start: number; samples: PointerSample[]; pointerId: number } | null>(null)
  const nearestTheme = useNearestTheme()

  React.useEffect(() => setMounted(true), [])

  React.useEffect(() => {
    if (!ctx?.open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") ctx.setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [ctx])

  useFocusTrap({ active: Boolean(ctx?.open), containerRef: panelRef })

  if (!mounted || !ctx?.open) return null

  const resolvedSide = side === "start" ? "left" : side === "end" ? "right" : side
  const isVertical = resolvedSide === "bottom" || resolvedSide === "top"

  const positionClass =
    resolvedSide === "bottom"
      ? "inset-x-0 bottom-0 rounded-t-(--radius-lg) border-t"
      : resolvedSide === "top"
        ? "inset-x-0 top-0 rounded-b-(--radius-lg) border-b"
        : resolvedSide === "left"
          ? "inset-y-0 start-0 w-3/4 max-w-sm border-e rounded-e-(--radius-lg)"
          : "inset-y-0 end-0 w-3/4 max-w-sm border-s rounded-s-(--radius-lg)"

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    const coord = isVertical ? e.clientY : e.clientX
    dragRef.current = { start: coord, samples: [{ value: coord, time: e.timeStamp }], pointerId: e.pointerId }
    setDragging(true)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore synthetic events
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag) return
    const coord = isVertical ? e.clientY : e.clientX
    pushPointerSample(drag.samples, coord, e.timeStamp)
    let delta = coord - drag.start
    if (resolvedSide === "top") delta = -delta
    if (resolvedSide === "left") delta = isRtl ? delta : -delta
    if (resolvedSide === "right") delta = isRtl ? -delta : delta
    const size = (isVertical ? panelRef.current?.offsetHeight : panelRef.current?.offsetWidth) ?? FALLBACK_PANEL_SIZE_PX
    setDragOffset(delta < 0 ? -rubberband(Math.abs(delta), size) : delta)
  }

  const handlePointerUp = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    setDragging(false)
    let velocity = computePointerVelocity(drag.samples)
    if (resolvedSide === "top") velocity = -velocity
    if (resolvedSide === "left") velocity = isRtl ? velocity : -velocity
    if (resolvedSide === "right") velocity = isRtl ? -velocity : velocity
    const projected = dragOffset + projectMomentum(velocity, DECELERATION_SNAPPY)
    if (projected > DISMISS_DISTANCE_PX || velocity > DISMISS_VELOCITY_PX) {
      setDragOffset(0)
      ctx.setOpen(false)
    } else {
      setDragOffset(0)
    }
  }

  const signedOffset = resolvedSide === "top" ? -dragOffset : resolvedSide === "left" ? (isRtl ? dragOffset : -dragOffset) : resolvedSide === "right" ? (isRtl ? -dragOffset : dragOffset) : dragOffset
  const transform = dragOffset === 0 ? undefined : isVertical ? `translate3d(0, ${signedOffset}px, 0)` : `translate3d(${signedOffset}px, 0, 0)`

  return createPortal(
    <div data-slot="drawer-portal" data-theme={nearestTheme} className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-(--frost-scrim) transition-opacity duration-200 motion-reduce:transition-none" onClick={() => ctx.setOpen(false)} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={ctx.titleId}
        aria-describedby={ctx.descriptionId}
        data-slot="drawer-content"
        data-side={resolvedSide}
        style={{
          ...style,
          transform,
          transition: dragging ? "none" : "transform 280ms var(--ease-spring)",
        }}
        className={cn("frost-heavy materialize-enter fixed z-50 flex max-h-[85dvh] flex-col p-5 text-foreground outline-none", positionClass, className)}
        {...props}
      >
        {isVertical ? (
          <div
            role="presentation"
            aria-label={t("drawer.dragHandle")}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="mx-auto mb-3 flex w-full cursor-grab touch-none justify-center py-1 active:cursor-grabbing"
          >
            <div className="h-1.5 w-12 rounded-full bg-border-strong" />
          </div>
        ) : null}
        {children}
        {showCloseButton ? (
          <Button
            variant="ghost"
            size="xs"
            iconOnly
            aria-label={t("drawer.close")}
            onClick={() => ctx.setOpen(false)}
            className="touch-target absolute end-4 top-4 text-muted-foreground hover:text-foreground"
          >
            <IconX aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </div>,
    document.body
  )
}

export function DrawerHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="drawer-header" className={cn("flex flex-col gap-1 text-center sm:text-start", className)} {...props} />
}

export function DrawerFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="drawer-footer" className={cn("mt-auto flex flex-col gap-2 pt-4", className)} {...props} />
}

export function DrawerTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  const ctx = React.useContext(DrawerContext)
  return <h2 id={ctx?.titleId} data-slot="drawer-title" className={cn("text-base font-semibold tracking-[-0.01em] text-foreground", className)} {...props} />
}

export function DrawerDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  const ctx = React.useContext(DrawerContext)
  return <p id={ctx?.descriptionId} data-slot="drawer-description" className={cn("text-vibrant-muted text-sm", className)} {...props} />
}

export type DrawerHeaderProps = React.HTMLAttributes<HTMLDivElement>
export type DrawerFooterProps = React.HTMLAttributes<HTMLDivElement>
export type DrawerTitleProps = React.HTMLAttributes<HTMLHeadingElement>
export type DrawerDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>
