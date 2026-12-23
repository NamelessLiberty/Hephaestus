"use client"

import * as React from "react"

import { useLiveAnnouncer } from "../../hooks/use-live-announcer"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { cardVariants } from "../card/card"
import type { CardEffect, CardSize, CardVariant } from "../card/card"

const DEFAULT_RADIUS = 260
const DEFAULT_NEIGHBOR_LIFT = 10
const DEFAULT_NEIGHBOR_PUSH = 8
const DEFAULT_NEIGHBOR_SCALE = 0.025
const DEFAULT_LIFT_SCALE = 1.045
const DEFAULT_LIFT_OFFSET = 6
const HALF_DIVISOR = 2
const MAX_TILT_DEG = 4
const TILT_FACTOR = 0.025
const KEYBOARD_STEP_PX = 24
const KEYBOARD_LARGE_STEP_PX = 64

interface DragLiftGroupState {
  activeId: string | null
  pointerX: number
  pointerY: number
  dx: number
  dy: number
  radius: number
  neighborLift: number
  neighborPush: number
  neighborScale: number
  setDragState: (state: { activeId: string | null; pointerX: number; pointerY: number; dx: number; dy: number }) => void
}

const DragLiftGroupContext = React.createContext<DragLiftGroupState | null>(null)

export interface DragLiftGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  radius?: number
  neighborLift?: number
  neighborPush?: number
  neighborScale?: number
}

export function DragLiftGroup({
  radius = DEFAULT_RADIUS,
  neighborLift = DEFAULT_NEIGHBOR_LIFT,
  neighborPush = DEFAULT_NEIGHBOR_PUSH,
  neighborScale = DEFAULT_NEIGHBOR_SCALE,
  className,
  children,
  ...props
}: DragLiftGroupProps) {
  const [dragState, setDragState] = React.useState({
    activeId: null as string | null,
    pointerX: 0,
    pointerY: 0,
    dx: 0,
    dy: 0,
  })

  const value = React.useMemo<DragLiftGroupState>(
    () => ({ ...dragState, radius, neighborLift, neighborPush, neighborScale, setDragState }),
    [dragState, radius, neighborLift, neighborPush, neighborScale]
  )

  return (
    <DragLiftGroupContext.Provider value={value}>
      <div data-slot="drag-lift-group" className={cn("relative", className)} {...props}>
        {children}
      </div>
    </DragLiftGroupContext.Provider>
  )
}

export interface DragLiftProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  size?: CardSize
  effect?: CardEffect
  liftScale?: number
  liftOffset?: number
  snapBack?: boolean
  disabled?: boolean
  /** Accessible item name announced during keyboard drag-and-drop. */
  dragLabel?: string
  around?: React.ReactNode
  onLiftStart?: () => void
  onLiftEnd?: () => void
  onDropPosition?: (offset: { x: number; y: number }) => void
}

/**
 * Accessible draggable card supporting both:
 * - Fluid 1:1 pointer dragging (respecting grab offset, pointer capture, proximity lift)
 * - Full keyboard drag-and-drop (`Space`/`Enter` to lift, Arrow keys to move, `Space`/`Enter` to drop, `Escape` to cancel)
 * with polite `aria-live` status announcements for every state transition.
 */
export function DragLift({
  variant = "default",
  size = "m",
  effect = "none",
  liftScale = DEFAULT_LIFT_SCALE,
  liftOffset = DEFAULT_LIFT_OFFSET,
  snapBack = true,
  disabled = false,
  dragLabel = "item",
  around,
  onLiftStart,
  onLiftEnd,
  onDropPosition,
  className,
  style,
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onKeyDown,
  ...props
}: DragLiftProps) {
  const cardId = React.useId()
  const instructionsId = `${cardId}-instructions`
  const group = React.useContext(DragLiftGroupContext)
  const { t, isRtl } = useHephaestusI18n()
  const { announce, LiveRegion } = useLiveAnnouncer()
  const cardRef = React.useRef<HTMLDivElement | null>(null)
  const originRef = React.useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null)
  const preKeyboardOffsetRef = React.useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  const [isLifted, setIsLifted] = React.useState(false)
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })

  const neighborTransform = React.useMemo(() => {
    if (!group || !group.activeId || group.activeId === cardId || !cardRef.current) return null
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / HALF_DIVISOR
    const cy = rect.top + rect.height / HALF_DIVISOR
    const dx = cx - group.pointerX
    const dy = cy - group.pointerY
    const dist = Math.hypot(dx, dy)
    if (dist >= group.radius) return null

    const raw = 1 - dist / group.radius
    const influence = raw * raw
    const unitX = dist > 0 ? dx / dist : 0
    const unitY = dist > 0 ? dy / dist : 0

    return {
      influence,
      tx: unitX * influence * group.neighborPush,
      ty: unitY * influence * group.neighborPush - influence * group.neighborLift,
      scale: 1 + influence * group.neighborScale,
    }
  }, [group, cardId])

  const formatPosition = (pos: { x: number; y: number }) => `${Math.round(pos.x)}, ${Math.round(pos.y)}`

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(e)
    if (disabled || e.button !== 0) return
    const target = e.target as HTMLElement | null
    if (target?.closest("button, a, input, select, textarea, [data-drag-lift-ignore]")) return

    originRef.current = { startX: e.clientX, startY: e.clientY, baseX: offset.x, baseY: offset.y }
    setIsLifted(true)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore synthetic events
    }
    group?.setDragState({ activeId: cardId, pointerX: e.clientX, pointerY: e.clientY, dx: offset.x, dy: offset.y })
    announce(t("drag.lifted", { item: dragLabel, position: formatPosition(offset) }))
    onLiftStart?.()
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (!originRef.current || !isLifted) return
    const dx = originRef.current.baseX + (e.clientX - originRef.current.startX)
    const dy = originRef.current.baseY + (e.clientY - originRef.current.startY)
    setOffset({ x: dx, y: dy })
    group?.setDragState({ activeId: cardId, pointerX: e.clientX, pointerY: e.clientY, dx, dy })
  }

  const finishLift = (cancelled = false) => {
    const finalOffset = offset
    originRef.current = null
    setIsLifted(false)
    if (cancelled) {
      setOffset(preKeyboardOffsetRef.current)
      announce(t("drag.cancelled", { item: dragLabel }), "assertive")
    } else {
      onDropPosition?.(finalOffset)
      announce(t("drag.dropped", { item: dragLabel, position: formatPosition(finalOffset) }))
      if (snapBack) setOffset({ x: 0, y: 0 })
    }
    if (group?.activeId === cardId) {
      group.setDragState({ activeId: null, pointerX: 0, pointerY: 0, dx: 0, dy: 0 })
    }
    onLiftEnd?.()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (disabled) return

    if (e.key === " " || e.key === "Enter") {
      e.preventDefault()
      if (!isLifted) {
        preKeyboardOffsetRef.current = offset
        setIsLifted(true)
        onLiftStart?.()
        announce(t("drag.lifted", { item: dragLabel, position: formatPosition(offset) }))
      } else {
        finishLift(false)
      }
      return
    }

    if (!isLifted) return

    if (e.key === "Escape") {
      e.preventDefault()
      finishLift(true)
      return
    }

    const step = e.shiftKey ? KEYBOARD_LARGE_STEP_PX : KEYBOARD_STEP_PX
    const dirFactor = isRtl ? -1 : 1
    let dx = 0
    let dy = 0
    if (e.key === "ArrowRight") dx = step * dirFactor
    else if (e.key === "ArrowLeft") dx = -step * dirFactor
    else if (e.key === "ArrowDown") dy = step
    else if (e.key === "ArrowUp") dy = -step
    else return

    e.preventDefault()
    const next = { x: offset.x + dx, y: offset.y + dy }
    setOffset(next)
    announce(t("drag.moved", { item: dragLabel, position: formatPosition(next) }))
  }

  const tiltDeg = isLifted ? Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, offset.x * TILT_FACTOR)) : 0

  let computedTransform = `translate3d(${offset.x}px, ${offset.y}px, 0)`
  if (isLifted) {
    computedTransform = `translate3d(${offset.x}px, ${offset.y - liftOffset}px, 0) scale(${liftScale}) rotate(${tiltDeg}deg)`
  } else if (neighborTransform) {
    computedTransform = `translate3d(${offset.x + neighborTransform.tx}px, ${offset.y + neighborTransform.ty}px, 0) scale(${neighborTransform.scale})`
  }

  return (
    <>
      <LiveRegion />
      <span id={instructionsId} className="sr-only">
        {t("drag.instructions")}
      </span>
      <div
        ref={cardRef}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-pressed={isLifted}
        aria-describedby={instructionsId}
        data-slot="drag-lift"
        data-lifted={isLifted}
        data-neighbor-lifted={Boolean(neighborTransform)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => {
          onPointerUp?.(e)
          if (originRef.current) finishLift(false)
        }}
        onPointerCancel={(e) => {
          onPointerCancel?.(e)
          if (originRef.current) finishLift(true)
        }}
        onKeyDown={handleKeyDown}
        style={{
          transform: computedTransform,
          transition: isLifted
            ? "box-shadow 220ms var(--ease-spring)"
            : "transform 320ms var(--ease-spring), box-shadow 320ms var(--ease-spring)",
          ...style,
        }}
        className={cn(
          cardVariants({ variant, size, effect }),
          "relative touch-none select-none outline-none focus-visible:shadow-(--focus-ring) motion-reduce:transition-none",
          isLifted && "z-30 cursor-grabbing shadow-(--frost-shadow) ring-2 ring-(--ring-color)",
          !isLifted && !disabled && "z-10 cursor-grab shadow-(--shadow-sm)",
          disabled && "cursor-default opacity-60",
          className
        )}
        {...props}
      >
        {around ? (
          <div
            data-slot="drag-lift-around"
            style={{
              transform: isLifted ? "translate3d(0, -4px, 0) scale(1.03)" : "translate3d(0, 0, 0) scale(1)",
              transition: "transform 260ms var(--ease-spring), opacity 220ms ease",
            }}
            className="pointer-events-none relative z-10 motion-reduce:transition-none"
          >
            {around}
          </div>
        ) : null}
        {children}
      </div>
    </>
  )
}
