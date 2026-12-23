"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

export type SwipeActionTone = "default" | "primary" | "positive" | "warning" | "destructive"
export type SwipeActionsReleaseMode = "tray" | "stepped"

export interface SwipeAction {
  /** Unique identifier for this action. */
  id: string
  /** Visible action label (also used for accessibility). */
  label: React.ReactNode
  /** Optional icon displayed above/beside the label. */
  icon?: React.ReactNode
  /** Semantic color tone for the action strip. Defaults to `"default"`. */
  tone?: SwipeActionTone
  /** Preferred snapped width in pixels when revealed in tray mode. Defaults to `actionWidth`. */
  width?: number
  /** Callback invoked when triggered by click or full swipe. */
  onAction: () => void | Promise<void>
  /** Closes the row automatically after clicking the action. Defaults to `true`. */
  closeOnAction?: boolean
  /** Optional class override on the action button. */
  className?: string
}

export interface SwipeActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Actions revealed behind the row when sliding right (`offsetX > 0`). */
  leftActions?: SwipeAction[]
  /** Actions revealed behind the row when sliding left (`offsetX < 0`). */
  rightActions?: SwipeAction[]
  /** Default snapped width in pixels per action button. Defaults to `76`. */
  actionWidth?: number
  /** Enables deep full-swipe to stretch the edge action full width and fire on release. Defaults to `true`. */
  fullSwipe?: boolean
  /** Minimum swipe distance in pixels before full-swipe engages. */
  fullSwipeThreshold?: number
  /** Minimum swipe distance in pixels for `"stepped"` mode's partial trigger. Defaults to `52`. */
  partialThreshold?: number
  /**
   * Release behavior:
   * - `"tray"` (default): snaps open to reveal clickable stretching action buttons; deep pull triggers edge action.
   * - `"stepped"`: partial release triggers first action and full release triggers outer edge action immediately.
   */
  releaseMode?: SwipeActionsReleaseMode
  /** Disables swipe dragging. Defaults to `false`. */
  disabled?: boolean
  /** Callback fired when an action tray opens or closes (`"left" | "right" | null`). */
  onOpenChange?: (side: "left" | "right" | null) => void
  /** Optional class applied to the sliding row surface wrapper. */
  contentClassName?: string
}

const TONE_CLASSES: Record<SwipeActionTone, string> = {
  default: "bg-(--accent) text-(--foreground)",
  primary: "bg-(--color-primary-vibrant)/25 text-(--color-primary-vibrant)",
  positive: "bg-(--color-positive-vibrant)/25 text-(--color-positive-vibrant)",
  warning: "bg-(--color-warning-vibrant)/25 text-(--color-warning-vibrant)",
  destructive: "bg-(--color-negative-vibrant)/25 text-(--color-negative-vibrant)",
}

const SPRING_EASING = "cubic-bezier(0.22, 1, 0.36, 1)"
const DRAG_ACTIVATION_PX = 4

function getTotalWidth(actions: SwipeAction[], defaultWidth: number): number {
  return actions.reduce((sum, a) => sum + (a.width ?? defaultWidth), 0)
}

function applyRubberBand(delta: number, maxLimit: number): number {
  const abs = Math.abs(delta)
  if (abs <= maxLimit) return delta
  const overflow = abs - maxLimit
  const damped = maxLimit + overflow * 0.32
  return Math.sign(delta) * damped
}

interface ActionTrayProps {
  side: "left" | "right"
  actions: SwipeAction[]
  revealWidth: number
  isDragging: boolean
  isFullSwipe: boolean
  onTrigger: (action: SwipeAction) => void
}

function ActionTray({ side, actions, revealWidth, isDragging, isFullSwipe, onTrigger }: ActionTrayProps) {
  if (actions.length === 0) return null

  const activeEdgeIndex = side === "left" ? 0 : actions.length - 1
  const transition = isDragging ? "none" : `width 240ms ${SPRING_EASING}, opacity 180ms ease`

  return (
    <div
      data-slot={`swipe-actions-${side}`}
      aria-hidden={revealWidth <= 1}
      style={{
        width: `${Math.max(0, revealWidth)}px`,
        transition,
      }}
      className={cn(
        "absolute inset-y-0 flex overflow-hidden",
        side === "left" ? "left-0 justify-start" : "right-0 justify-end"
      )}
    >
      {actions.map((action, index) => {
        const isEdge = index === activeEdgeIndex
        const collapsedByFullSwipe = isFullSwipe && !isEdge

        return (
          <button
            key={action.id}
            type="button"
            tabIndex={revealWidth > 20 && !collapsedByFullSwipe ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation()
              onTrigger(action)
            }}
            style={{
              flexGrow: collapsedByFullSwipe ? 0 : 1,
              flexShrink: 1,
              flexBasis: "0%",
              transition: isDragging
                ? `flex-grow 180ms ${SPRING_EASING}, opacity 140ms ease`
                : `flex-grow 240ms ${SPRING_EASING}, opacity 180ms ease`,
            }}
            className={cn(
              "flex h-full min-w-0 cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden whitespace-nowrap px-2 text-[11px] font-medium select-none",
              TONE_CLASSES[action.tone ?? "default"],
              collapsedByFullSwipe && "pointer-events-none px-0 opacity-0",
              action.className
            )}
          >
            {action.icon ? (
              <span
                className={cn(
                  "flex shrink-0 items-center justify-center transition-transform duration-150",
                  isFullSwipe && isEdge && "scale-115"
                )}
              >
                {action.icon}
              </span>
            ) : null}
            <span className={cn("truncate leading-none transition-opacity duration-150", revealWidth < 36 && "opacity-0")}>
              {action.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * Swipeable row container whose foreground content slides horizontally while trailing or leading
 * action buttons stretch smoothly behind it.
 */
export function SwipeActions({
  leftActions = [],
  rightActions = [],
  actionWidth = 76,
  fullSwipe = true,
  fullSwipeThreshold,
  partialThreshold = 52,
  releaseMode = "tray",
  disabled = false,
  onOpenChange,
  contentClassName,
  className,
  children,
  onClick,
  ...props
}: SwipeActionsProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const dragRef = React.useRef<{
    pointerId: number
    startX: number
    startY: number
    baseOffset: number
    activated: boolean
  } | null>(null)

  const [offsetX, setOffsetX] = React.useState(0)
  const [isDragging, setIsDragging] = React.useState(false)
  const openSideRef = React.useRef<"left" | "right" | null>(null)

  const leftTrayWidth = React.useMemo(() => getTotalWidth(leftActions, actionWidth), [leftActions, actionWidth])
  const rightTrayWidth = React.useMemo(() => getTotalWidth(rightActions, actionWidth), [rightActions, actionWidth])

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
      if (action.closeOnAction !== false) {
        commitOpenState(0)
      }
      void action.onAction()
    },
    [commitOpenState]
  )

  const resolveThresholds = React.useCallback(
    (side: "left" | "right") => {
      const width = containerRef.current?.offsetWidth ?? 320
      const trayWidth = side === "left" ? leftTrayWidth : rightTrayWidth
      const resolvedFull = fullSwipeThreshold ?? Math.max(trayWidth + 44, Math.min(200, Math.round(width * 0.52)))
      return { trayWidth, resolvedFull, maxDrag: Math.max(resolvedFull + 36, width * 0.72) }
    },
    [leftTrayWidth, rightTrayWidth, fullSwipeThreshold]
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
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag) return

    const rawDelta = e.clientX - drag.startX
    const rawDeltaY = e.clientY - drag.startY

    if (!drag.activated) {
      if (Math.abs(rawDelta) < DRAG_ACTIVATION_PX && Math.abs(rawDeltaY) < DRAG_ACTIVATION_PX) return
      if (Math.abs(rawDeltaY) > Math.abs(rawDelta)) {
        dragRef.current = null
        return
      }
      drag.activated = true
      setIsDragging(true)
      try {
        e.currentTarget.setPointerCapture(drag.pointerId)
      } catch {
        // Ignore capture failure on synthetic events
      }
    }

    const candidate = drag.baseOffset + rawDelta
    if (candidate > 0 && leftActions.length === 0) {
      setOffsetX(0)
      return
    }
    if (candidate < 0 && rightActions.length === 0) {
      setOffsetX(0)
      return
    }

    const side: "left" | "right" = candidate >= 0 ? "left" : "right"
    const { maxDrag } = resolveThresholds(side)
    setOffsetX(applyRubberBand(candidate, maxDrag))
  }

  const finishSwipe = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null

    if (!drag.activated) return
    setIsDragging(false)

    if (Math.abs(offsetX) < 1) {
      commitOpenState(0)
      return
    }

    const side: "left" | "right" = offsetX > 0 ? "left" : "right"
    const actions = side === "left" ? leftActions : rightActions
    const { trayWidth, resolvedFull } = resolveThresholds(side)
    const abs = Math.abs(offsetX)
    const edgeAction = side === "left" ? actions[0] : actions[actions.length - 1]
    const primaryAction = side === "left" ? actions[actions.length - 1] : actions[0]

    if (fullSwipe && edgeAction && abs >= resolvedFull) {
      commitOpenState(0)
      void edgeAction.onAction()
      return
    }

    if (releaseMode === "stepped") {
      if (primaryAction && abs >= partialThreshold) {
        commitOpenState(0)
        void primaryAction.onAction()
        return
      }
      commitOpenState(0)
      return
    }

    if (trayWidth > 0 && abs >= trayWidth * 0.45) {
      commitOpenState(side === "left" ? trayWidth : -trayWidth)
      return
    }

    commitOpenState(0)
  }

  const handleRowClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Math.abs(offsetX) > 4 && !isDragging) {
      e.preventDefault()
      commitOpenState(0)
      return
    }
    onClick?.(e)
  }

  const activeSide: "left" | "right" | null = offsetX > 0 ? "left" : offsetX < 0 ? "right" : null
  const activeAbs = Math.abs(offsetX)
  const isLeftFull = activeSide === "left" && fullSwipe && activeAbs >= resolveThresholds("left").resolvedFull
  const isRightFull = activeSide === "right" && fullSwipe && activeAbs >= resolveThresholds("right").resolvedFull

  return (
    <div
      ref={containerRef}
      data-slot="swipe-actions"
      data-open-side={openSideRef.current ?? "none"}
      className={cn("relative overflow-hidden rounded-(--radius-md)", className)}
      {...props}
    >
      <ActionTray
        side="left"
        actions={leftActions}
        revealWidth={offsetX > 0 ? activeAbs : 0}
        isDragging={isDragging}
        isFullSwipe={isLeftFull}
        onTrigger={handleActionClick}
      />
      <ActionTray
        side="right"
        actions={rightActions}
        revealWidth={offsetX < 0 ? activeAbs : 0}
        isDragging={isDragging}
        isFullSwipe={isRightFull}
        onTrigger={handleActionClick}
      />

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishSwipe}
        onPointerCancel={finishSwipe}
        onClick={handleRowClick}
        style={{
          transform: `translate3d(${offsetX}px, 0, 0)`,
          transition: isDragging ? "none" : `transform 240ms ${SPRING_EASING}`,
        }}
        className={cn("relative z-10 touch-pan-y select-none will-change-transform motion-reduce:transition-none", contentClassName)}
      >
        {children}
      </div>
    </div>
  )
}
