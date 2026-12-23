"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { IconX } from "../../icons"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Button } from "../button/button"

const HOVER_LEAVE_DELAY_MS = 120
const DEFAULT_MAX_VISIBLE = 3
const DEFAULT_PEEK_OFFSET = 10
const DEFAULT_SCALE_STEP = 0.05
const DEFAULT_OPACITY_STEP = 0.14
const DEFAULT_GAP = 8
const FALLBACK_ITEM_HEIGHT = 64
const MIN_STACK_SCALE = 0.78
const MAX_STAGGER_INDEX = 6
const STAGGER_STEP_MS = 18

export type ToastStackDirection = "down" | "up"

export interface ToastStackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum number of notifications visible in the compressed pile. Defaults to `3`. */
  maxVisible?: number
  /** Vertical peek distance in pixels per stacked layer when collapsed. Defaults to `10`. */
  peekOffset?: number
  /** Scale reduction factor per stacked layer behind the front card. Defaults to `0.05`. */
  scaleStep?: number
  /** Opacity reduction per stacked layer behind the front card. Defaults to `0.14`. */
  opacityStep?: number
  /** Vertical gap in pixels between expanded notifications. Defaults to `8`. */
  gap?: number
  /** Direction back items peek in the collapsed pile (`"down"` or `"up"`). Defaults to `"down"`. */
  direction?: ToastStackDirection
  /** Initial expanded state when uncontrolled. Defaults to `false`. */
  defaultExpanded?: boolean
  /** Controlled expanded state (overrides internal hover/toggle state). */
  expanded?: boolean
  /** Callback fired when expanded state changes. */
  onExpandedChange?: (expanded: boolean) => void
  /** Optional clear-all handler; renders a compact control when expanded and multiple items exist. */
  onClearAll?: () => void
}

export interface ToastStackItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual surface glass/solid style. Defaults to `"frost"`. */
  effect?: "none" | "frost"
}

/**
 * Individual notification card container styled for {@link ToastStack}.
 */
export function ToastStackItem({ effect = "frost", className, children, ...props }: ToastStackItemProps) {
  return (
    <div
      data-slot="toast-stack-item"
      className={cn(
        "w-full rounded-(--radius-md) p-3 text-sm text-foreground",
        effect === "frost" ? "frost" : "frost",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Notification pile container whose items compress into a compact layered deck and expand
 * smoothly into a vertical stack on hover or focus.
 */
export function ToastStack({
  maxVisible = DEFAULT_MAX_VISIBLE,
  peekOffset = DEFAULT_PEEK_OFFSET,
  scaleStep = DEFAULT_SCALE_STEP,
  opacityStep = DEFAULT_OPACITY_STEP,
  gap = DEFAULT_GAP,
  direction = "down",
  defaultExpanded = false,
  expanded: expandedProp,
  onExpandedChange,
  onClearAll,
  className,
  style,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}: ToastStackProps) {
  const { t } = useHephaestusI18n()
  const items = React.useMemo(() => React.Children.toArray(children), [children])
  const count = items.length

  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded)
  const isExpanded = expandedProp ?? internalExpanded
  const leaveTimerRef = React.useRef<number | null>(null)
  const itemRefs = React.useRef<Array<HTMLDivElement | null>>([])
  const [heights, setHeights] = React.useState<number[]>([])

  const updateExpanded = React.useCallback(
    (next: boolean) => {
      if (expandedProp === undefined) {
        setInternalExpanded(next)
      }
      onExpandedChange?.(next)
    },
    [expandedProp, onExpandedChange]
  )

  React.useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current)
      }
    }
  }, [])

  React.useEffect(() => {
    const measure = () => {
      const next = items.map((_, i) => itemRefs.current[i]?.offsetHeight ?? FALLBACK_ITEM_HEIGHT)
      setHeights((prev) => (prev.length === next.length && prev.every((h, idx) => h === next[idx]) ? prev : next))
    }

    measure()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(measure)
    for (let i = 0; i < items.length; i++) {
      const el = itemRefs.current[i]
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [items])

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
    updateExpanded(true)
    onMouseEnter?.(e)
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    leaveTimerRef.current = window.setTimeout(() => {
      updateExpanded(false)
      leaveTimerRef.current = null
    }, HOVER_LEAVE_DELAY_MS)
    onMouseLeave?.(e)
  }

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
    updateExpanded(true)
    onFocus?.(e)
  }

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const related = e.relatedTarget as Node | null
    if (!related || !e.currentTarget.contains(related)) {
      updateExpanded(false)
    }
    onBlur?.(e)
  }

  if (count === 0) return null

  const resolvedHeights = items.map((_, i) => heights[i] ?? FALLBACK_ITEM_HEIGHT)
  const frontHeight = resolvedHeights[0] ?? FALLBACK_ITEM_HEIGHT
  const visibleLayers = Math.min(count, maxVisible)
  const collapsedHeight = frontHeight + Math.max(0, visibleLayers - 1) * peekOffset
  const expandedHeight = resolvedHeights.reduce((sum, h) => sum + h, 0) + Math.max(0, count - 1) * gap

  const cumulativeTops: number[] = []
  let runningTop = 0
  for (let i = 0; i < count; i++) {
    cumulativeTops.push(runningTop)
    runningTop += (resolvedHeights[i] ?? FALLBACK_ITEM_HEIGHT) + gap
  }

  return (
    <div
      role="region"
      aria-label={props["aria-label"] ?? t("toast.regionLabel")}
      data-slot="toast-stack"
      data-expanded={isExpanded}
      data-direction={direction}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={style}
      className={cn("flex w-full max-w-sm flex-col", className)}
      {...props}
    >
      <div
        className="relative w-full transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ height: `${isExpanded ? expandedHeight : collapsedHeight}px` }}
      >
        {items.map((child, index) => {
          const itemHeight = resolvedHeights[index] ?? frontHeight
          const clampedLayer = Math.min(index, maxVisible - 1)
          const hiddenInPile = !isExpanded && index >= maxVisible

          let translateY: number
          let scale: number
          let opacity: number

          if (isExpanded) {
            translateY = cumulativeTops[index] ?? 0
            scale = 1
            opacity = 1
          } else if (direction === "up") {
            const collapsedBase = collapsedHeight - itemHeight
            translateY = collapsedBase - clampedLayer * peekOffset
            scale = Math.max(MIN_STACK_SCALE, 1 - clampedLayer * scaleStep)
            opacity = hiddenInPile ? 0 : Math.max(0, 1 - clampedLayer * opacityStep)
          } else {
            translateY = index === 0 ? 0 : frontHeight - itemHeight + clampedLayer * peekOffset
            scale = Math.max(MIN_STACK_SCALE, 1 - clampedLayer * scaleStep)
            opacity = hiddenInPile ? 0 : Math.max(0, 1 - clampedLayer * opacityStep)
          }

          return (
            <div
              key={(React.isValidElement(child) && child.key !== null ? child.key : index) as React.Key}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              onClick={() => {
                if (!isExpanded) updateExpanded(true)
              }}
              style={{
                zIndex: count - index,
                transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                transformOrigin: direction === "up" ? "top center" : "bottom center",
                opacity,
                transitionProperty: "transform, opacity",
                transitionDuration: "300ms",
                transitionTimingFunction: "var(--ease-spring)",
                transitionDelay: isExpanded ? `${Math.min(index, MAX_STAGGER_INDEX) * STAGGER_STEP_MS}ms` : "0ms",
              }}
              className={cn(
                "absolute inset-x-0 top-0 will-change-transform motion-reduce:transition-none",
                hiddenInPile && "pointer-events-none"
              )}
            >
              {child}
            </div>
          )
        })}
      </div>

      {onClearAll && count > 1 ? (
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-250 ease-out",
            isExpanded ? "pointer-events-auto grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="flex justify-end overflow-hidden pt-2">
            <Button type="button" size="xs" variant="outline" effect="frost" startIcon={<IconX aria-hidden="true" />} onClick={onClearAll}>
              {t("common.clear")} ({count})
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
