"use client"

import * as React from "react"

import { computePointerVelocity, DECELERATION_SNAPPY, DRAG_THRESHOLD_PX, projectMomentum, pushPointerSample, rubberband } from "../../lib/physics"
import type { PointerSample } from "../../lib/physics"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

export type SwipeActionTone = "default" | "primary" | "positive" | "warning" | "destructive"
export type SwipeActionsReleaseMode = "tray" | "stepped"

export interface SwipeAction {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  tone?: SwipeActionTone
  width?: number
  onAction: () => void | Promise<void>
  closeOnAction?: boolean
  className?: string
}

export interface SwipeActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  leftActions?: SwipeAction[]
  rightActions?: SwipeAction[]
  actionWidth?: number
  fullSwipe?: boolean
  fullSwipeThreshold?: number
  partialThreshold?: number
  releaseMode?: SwipeActionsReleaseMode
  disabled?: boolean
  onOpenChange?: (side: "left" | "right" | null) => void
  contentClassName?: string
}

const DEFAULT_ACTION_WIDTH = 76
const DEFAULT_PARTIAL_THRESHOLD = 52
const FALLBACK_CONTAINER_WIDTH = 320
const FULL_SWIPE_PAD = 44
const FULL_SWIPE_CAP = 200
const FULL_SWIPE_RATIO = 0.52
const MAX_DRAG_PAD = 36
const MAX_DRAG_RATIO = 0.72
const SNAP_OPEN_RATIO = 0.45
const LABEL_HIDE_WIDTH = 36
const FOCUSABLE_REVEAL_WIDTH = 20
const CLICK_SUPPRESS_PX = 4

const TONE_CLASSES: Record<SwipeActionTone, string> = {
  default: "bg-accent text-accent-foreground",
  primary: "bg-primary text-primary-foreground",
  positive: "bg-positive text-positive-foreground",
  warning: "bg-warning text-warning-foreground",
  destructive: "bg-destructive text-destructive-foreground",
}

function getTotalWidth(actions: SwipeAction[], defaultWidth: number): number {
  return actions.reduce((sum, a) => sum + (a.width ?? defaultWidth), 0)
}

interface ActionTrayProps {
  side: "start" | "end"
  actions: SwipeAction[]
  revealWidth: number
  isDragging: boolean
  isFullSwipe: boolean
  onTrigger: (action: SwipeAction) => void
}

function ActionTray({ side, actions, revealWidth, isDragging, isFullSwipe, onTrigger }: ActionTrayProps) {
  if (actions.length === 0) return null
  const activeEdgeIndex = side === "start" ? 0 : actions.length - 1
  const transition = isDragging ? "none" : "width 240ms var(--ease-spring), opacity 180ms ease"

  return (
    <div
      data-slot={`swipe-actions-${side === "start" ? "left" : "right"}`}
      aria-hidden={revealWidth <= 1}
      style={{ width: `${Math.max(0, revealWidth)}px`, transition }}
      className={cn("absolute inset-y-0 flex overflow-hidden motion-reduce:transition-none", side === "start" ? "start-0 justify-start" : "end-0 justify-end")}
    >
      {actions.map((action, index) => {
        const isEdge = index === activeEdgeIndex
        const collapsedByFullSwipe = isFullSwipe && !isEdge

        return (
          <button
            key={action.id}
            type="button"
            tabIndex={revealWidth > FOCUSABLE_REVEAL_WIDTH && !collapsedByFullSwipe ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation()
              onTrigger(action)
            }}
            style={{
              flexGrow: collapsedByFullSwipe ? 0 : 1,
              flexShrink: 1,
              flexBasis: "0%",
              transition: isDragging ? "flex-grow 180ms var(--ease-spring), opacity 140ms ease" : "flex-grow 240ms var(--ease-spring), opacity 180ms ease",
            }}
            className={cn(
              "touch-target flex h-full min-w-0 cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden px-2 text-xs font-medium whitespace-nowrap select-none motion-reduce:transition-none",
              TONE_CLASSES[action.tone ?? "default"],
              collapsedByFullSwipe && "pointer-events-none px-0 opacity-0",
              action.className
            )}
          >
            {action.icon ? (
              <span className={cn("flex shrink-0 items-center justify-center transition-transform duration-150", isFullSwipe && isEdge && "scale-110")}>
                {action.icon}
              </span>
            ) : null}
            <span className={cn("truncate leading-none transition-opacity duration-150", revealWidth < LABEL_HIDE_WIDTH && "opacity-0")}>{action.label}</span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * RTL-aware swipeable row container with Apple hyperbolic rubber-banding,
 * velocity handoff, exponential momentum projection, and tap hysteresis.
 */
export function SwipeActions({
  leftActions = [],
  rightActions = [],
  actionWidth = DEFAULT_ACTION_WIDTH,
  fullSwipe = true,
  fullSwipeThreshold,
  partialThreshold = DEFAULT_PARTIAL_THRESHOLD,
  releaseMode = "tray",
  disabled = false,
  onOpenChange,
  contentClassName,
  className,
  children,
  onClick,
  ...props
}: SwipeActionsProps) {
  const { isRtl } = useHephaestusI18n()
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const dragRef = React.useRef<{
    pointerId: number
    startX: number
    startY: number
    baseOffset: number
    activated: boolean
    samples: PointerSample[]
  } | null>(null)

  const [offsetX, setOffsetX] = React.useState(0)
  const [isDragging, setIsDragging] = React.useState(false)
  const openSideRef = React.useRef<"left" | "right" | null>(null)

  const startTrayWidth = React.useMemo(() => getTotalWidth(leftActions, actionWidth), [leftActions, actionWidth])
  const endTrayWidth = React.useMemo(() => getTotalWidth(rightActions, actionWidth), [rightActions, actionWidth])

  const commitOpenState = React.useCallback(
    (nextOffset: number) => {
      setOffsetX(nextOffset)
      const nextSide: "left" | "right" | null = nextOffset > 0 ? "left" : nextOffset < 0 ? "right" : null
      if (openSideRef.current !== nextSide) {
        openSideRef.current = nextSide
        onOpenChange?.(nextSide)
      }
    },
    [onOpenChange]
  )

  const handleActionClick = React.useCallback(
    (action: SwipeAction) => {
      if (action.closeOnAction !== false) commitOpenState(0)
      void action.onAction()
    },
    [commitOpenState]
  )

  const resolveThresholds = React.useCallback(
    (side: "left" | "right") => {
      const width = containerRef.current?.offsetWidth ?? FALLBACK_CONTAINER_WIDTH
      const trayWidth = side === "left" ? startTrayWidth : endTrayWidth
      const resolvedFull = fullSwipeThreshold ?? Math.max(trayWidth + FULL_SWIPE_PAD, Math.min(FULL_SWIPE_CAP, Math.round(width * FULL_SWIPE_RATIO)))
      return { trayWidth, resolvedFull, maxDrag: Math.max(resolvedFull + MAX_DRAG_PAD, width * MAX_DRAG_RATIO) }
    },
    [startTrayWidth, endTrayWidth, fullSwipeThreshold]
  )

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return
    if (leftActions.length === 0 && rightActions.length === 0) return
    const target = e.target as HTMLElement | null
    if (target?.closest("button, a, input, select, textarea, [data-swipe-ignore]")) return

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseOffset: offsetX,
      activated: false,
      samples: [{ value: e.clientX, time: e.timeStamp }],
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag) return

    const dirMultiplier = isRtl ? -1 : 1
    const rawDelta = (e.clientX - drag.startX) * dirMultiplier
    const rawDeltaY = e.clientY - drag.startY
    pushPointerSample(drag.samples, e.clientX, e.timeStamp)

    if (!drag.activated) {
      if (Math.abs(rawDelta) < DRAG_THRESHOLD_PX && Math.abs(rawDeltaY) < DRAG_THRESHOLD_PX) return
      if (Math.abs(rawDeltaY) > Math.abs(rawDelta)) {
        dragRef.current = null
        return
      }
      drag.activated = true
      setIsDragging(true)
      try {
        e.currentTarget.setPointerCapture(drag.pointerId)
      } catch {
        // Ignore synthetic capture failures
      }
    }

    const candidate = drag.baseOffset + rawDelta
    if ((candidate > 0 && leftActions.length === 0) || (candidate < 0 && rightActions.length === 0)) {
      setOffsetX(0)
      return
    }

    const side: "left" | "right" = candidate >= 0 ? "left" : "right"
    const { maxDrag } = resolveThresholds(side)
    const abs = Math.abs(candidate)
    if (abs <= maxDrag) {
      setOffsetX(candidate)
    } else {
      setOffsetX(Math.sign(candidate) * (maxDrag + rubberband(abs - maxDrag, maxDrag)))
    }
  }

  const finishSwipe = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    if (!drag.activated) return
    setIsDragging(false)

    const dirMultiplier = isRtl ? -1 : 1
    const velocity = computePointerVelocity(drag.samples) * dirMultiplier
    const projected = offsetX + projectMomentum(velocity, DECELERATION_SNAPPY)

    if (Math.abs(offsetX) < 1 && Math.abs(projected) < partialThreshold) {
      commitOpenState(0)
      return
    }

    const side: "left" | "right" = offsetX >= 0 ? "left" : "right"
    const actions = side === "left" ? leftActions : rightActions
    const { trayWidth, resolvedFull } = resolveThresholds(side)
    const effectiveAbs = Math.max(Math.abs(offsetX), Math.abs(projected))
    const edgeAction = side === "left" ? actions[0] : actions[actions.length - 1]
    const primaryAction = side === "left" ? actions[actions.length - 1] : actions[0]

    if (fullSwipe && edgeAction && Math.abs(offsetX) >= resolvedFull) {
      commitOpenState(0)
      void edgeAction.onAction()
      return
    }

    if (releaseMode === "stepped") {
      if (primaryAction && effectiveAbs >= partialThreshold) {
        commitOpenState(0)
        void primaryAction.onAction()
        return
      }
      commitOpenState(0)
      return
    }

    if (trayWidth > 0 && effectiveAbs >= trayWidth * SNAP_OPEN_RATIO) {
      commitOpenState(side === "left" ? trayWidth : -trayWidth)
      return
    }

    commitOpenState(0)
  }

  const handleRowClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Math.abs(offsetX) > CLICK_SUPPRESS_PX && !isDragging) {
      e.preventDefault()
      commitOpenState(0)
      return
    }
    onClick?.(e)
  }

  const activeSide: "left" | "right" | null = offsetX > 0 ? "left" : offsetX < 0 ? "right" : null
  const activeAbs = Math.abs(offsetX)
  const isStartFull = activeSide === "left" && fullSwipe && activeAbs >= resolveThresholds("left").resolvedFull
  const isEndFull = activeSide === "right" && fullSwipe && activeAbs >= resolveThresholds("right").resolvedFull
  const physicalTranslate = isRtl ? -offsetX : offsetX

  return (
    <div ref={containerRef} data-slot="swipe-actions" data-open-side={openSideRef.current ?? "none"} className={cn("relative overflow-hidden rounded-(--radius-md)", className)} {...props}>
      <ActionTray side="start" actions={leftActions} revealWidth={offsetX > 0 ? activeAbs : 0} isDragging={isDragging} isFullSwipe={isStartFull} onTrigger={handleActionClick} />
      <ActionTray side="end" actions={rightActions} revealWidth={offsetX < 0 ? activeAbs : 0} isDragging={isDragging} isFullSwipe={isEndFull} onTrigger={handleActionClick} />
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishSwipe}
        onPointerCancel={finishSwipe}
        onClick={handleRowClick}
        style={{
          transform: `translate3d(${physicalTranslate}px, 0, 0)`,
          transition: isDragging ? "none" : "transform 280ms var(--ease-spring)",
        }}
        className={cn("relative z-10 touch-pan-y select-none motion-reduce:transition-none", contentClassName)}
      >
        {children}
      </div>
    </div>
  )
}
