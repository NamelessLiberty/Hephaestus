"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { cardVariants } from "../card/card"
import type { CardEffect, CardSize, CardVariant } from "../card/card"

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
  /** Radius in pixels within which neighboring {@link DragLift} cards react to the lifted card. Defaults to `260`. */
  radius?: number
  /** Maximum vertical lift in pixels applied to neighboring cards. Defaults to `10`. */
  neighborLift?: number
  /** Maximum outward push in pixels applied to neighboring cards. Defaults to `8`. */
  neighborPush?: number
  /** Maximum additional scale applied to neighboring cards. Defaults to `0.025`. */
  neighborScale?: number
}

/**
 * Coordinates proximity lift, shadow, and subtle magnetic repulsion across neighboring {@link DragLift} cards.
 */
export function DragLiftGroup({
  radius = 260,
  neighborLift = 10,
  neighborPush = 8,
  neighborScale = 0.025,
  className,
  children,
  ...props
}: DragLiftGroupProps) {
  const [dragState, setDragState] = React.useState<{
    activeId: string | null
    pointerX: number
    pointerY: number
    dx: number
    dy: number
  }>({
    activeId: null,
    pointerX: 0,
    pointerY: 0,
    dx: 0,
    dy: 0,
  })

  const value = React.useMemo<DragLiftGroupState>(
    () => ({
      ...dragState,
      radius,
      neighborLift,
      neighborPush,
      neighborScale,
      setDragState,
    }),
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
  /** Visual surface style matching {@link Card}. Defaults to `"default"`. */
  variant?: CardVariant
  /** Internal spacing preset matching {@link Card}. Defaults to `"m"`. */
  size?: CardSize
  /** Surface glass/blur effect matching {@link Card}. Defaults to `"none"`. */
  effect?: CardEffect
  /** Scale applied to the card while lifted/dragged. Defaults to `1.045`. */
  liftScale?: number
  /** Resting vertical lift offset in pixels while grabbed. Defaults to `6`. */
  liftOffset?: number
  /** Whether the card springs back to origin when released. Defaults to `true`. */
  snapBack?: boolean
  /** Disables drag interactions. Defaults to `false`. */
  disabled?: boolean
  /** Optional decorative/companion layer rendered around the card that also lifts smoothly with it. */
  around?: React.ReactNode
  /** Fired when lifting starts. */
  onLiftStart?: () => void
  /** Fired when lifting ends. */
  onLiftEnd?: () => void
}

const ELEVATED_SHADOW =
  "0 24px 48px -8px oklch(0 0 0 / 0.72), 0 12px 24px -4px oklch(0 0 0 / 0.5), 0 0 0 1px color-mix(in srgb, var(--color-primary-vibrant) 25%, transparent)"

/**
 * Interactive draggable card that lifts upward, grows its shadow, and lifts nearby companion
 * elements or sibling {@link DragLift} cards inside a {@link DragLiftGroup}.
 */
export function DragLift({
  variant = "default",
  size = "m",
  effect = "none",
  liftScale = 1.045,
  liftOffset = 6,
  snapBack = true,
  disabled = false,
  around,
  onLiftStart,
  onLiftEnd,
  className,
  style,
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ...props
}: DragLiftProps) {
  const cardId = React.useId()
  const group = React.useContext(DragLiftGroupContext)
  const cardRef = React.useRef<HTMLDivElement | null>(null)
  const originRef = React.useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null)

  const [isLifted, setIsLifted] = React.useState(false)
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })

  const neighborTransform = React.useMemo(() => {
    if (!group || !group.activeId || group.activeId === cardId || !cardRef.current) {
      return null
    }
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(e)
    if (disabled || e.button !== 0) return
    const target = e.target as HTMLElement | null
    if (target?.closest("button, a, input, select, textarea, [data-drag-lift-ignore]")) return

    originRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseX: offset.x,
      baseY: offset.y,
    }
    setIsLifted(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    group?.setDragState({
      activeId: cardId,
      pointerX: e.clientX,
      pointerY: e.clientY,
      dx: offset.x,
      dy: offset.y,
    })
    onLiftStart?.()
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (!originRef.current || !isLifted) return
    const dx = originRef.current.baseX + (e.clientX - originRef.current.startX)
    const dy = originRef.current.baseY + (e.clientY - originRef.current.startY)
    setOffset({ x: dx, y: dy })
    group?.setDragState({
      activeId: cardId,
      pointerX: e.clientX,
      pointerY: e.clientY,
      dx,
      dy,
    })
  }

  const finishLift = () => {
    if (!originRef.current) return
    originRef.current = null
    setIsLifted(false)
    if (snapBack) {
      setOffset({ x: 0, y: 0 })
    }
    if (group?.activeId === cardId) {
      group.setDragState({
        activeId: null,
        pointerX: 0,
        pointerY: 0,
        dx: 0,
        dy: 0,
      })
    }
    onLiftEnd?.()
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerUp?.(e)
    finishLift()
  }

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerCancel?.(e)
    finishLift()
  }

  const tiltDeg = isLifted ? Math.max(-4, Math.min(4, offset.x * 0.025)) : 0

  let computedTransform = `translate3d(${offset.x}px, ${offset.y}px, 0)`
  let computedShadow: string | undefined
  if (isLifted) {
    computedTransform = `translate3d(${offset.x}px, ${offset.y - liftOffset}px, 0) scale(${liftScale}) rotate(${tiltDeg}deg)`
    computedShadow = ELEVATED_SHADOW
  } else if (neighborTransform) {
    computedTransform = `translate3d(${offset.x + neighborTransform.tx}px, ${offset.y + neighborTransform.ty}px, 0) scale(${neighborTransform.scale})`
    computedShadow = `0 ${Math.round(8 + neighborTransform.influence * 12)}px ${Math.round(18 + neighborTransform.influence * 16)}px -4px oklch(0 0 0 / ${(0.4 + neighborTransform.influence * 0.25).toFixed(2)})`
  }

  return (
    <div
      ref={cardRef}
      data-slot="drag-lift"
      data-lifted={isLifted}
      data-neighbor-lifted={Boolean(neighborTransform)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      style={
        {
          "--drag-lift-progress": isLifted ? "1" : neighborTransform ? neighborTransform.influence.toFixed(3) : "0",
          "--drag-lift-x": `${offset.x}px`,
          "--drag-lift-y": `${offset.y}px`,
          transform: computedTransform,
          boxShadow: computedShadow,
          transition: isLifted
            ? "box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        cardVariants({ variant, size, effect }),
        "relative touch-none select-none will-change-transform motion-reduce:transition-none",
        !disabled && (isLifted ? "z-30 cursor-grabbing" : "z-10 cursor-grab"),
        disabled && "cursor-default",
        className
      )}
      {...props}
    >
      {around ? (
        <div
          data-slot="drag-lift-around"
          style={{
            transform: isLifted ? "translate3d(0, -4px, 0) scale(1.03)" : "translate3d(0, 0, 0) scale(1)",
            transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
          }}
          className="pointer-events-none relative z-10"
        >
          {around}
        </div>
      ) : null}
      {children}
    </div>
  )
}
