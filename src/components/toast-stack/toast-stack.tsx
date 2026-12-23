"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { IconX } from "../../icons"
import { Button } from "../button/button"

const HOVER_LEAVE_DELAY_MS = 120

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
        "w-full rounded-(--radius-md) p-3 text-sm text-(--foreground)",
        effect === "frost"
          ? "border border-(--frost-border) bg-(--frost-bg) shadow-(--shadow-md) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]"
          : "border border-(--border) bg-(--surface) shadow-(--shadow-sm)",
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
  maxVisible = 3,
  peekOffset = 10,
  scaleStep = 0.05,
  opacityStep = 0.14,
  gap = 8,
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
      const next = items.map((_, i) => itemRefs.current[i]?.offsetHeight ?? 64)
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

  const resolvedHeights = items.map((_, i) => heights[i] ?? 64)
  const frontHeight = resolvedHeights[0] ?? 64
  const visibleLayers = Math.min(count, maxVisible)
  const collapsedHeight = frontHeight + Math.max(0, visibleLayers - 1) * peekOffset
  const expandedHeight = resolvedHeights.reduce((sum, h) => sum + h, 0) + Math.max(0, count - 1) * gap

  const cumulativeTops: number[] = []
  let runningTop = 0
  for (let i = 0; i < count; i++) {
    cumulativeTops.push(runningTop)
    runningTop += (resolvedHeights[i] ?? 64) + gap
  }

  return (
    <div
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
            scale = Math.max(0.78, 1 - clampedLayer * scaleStep)
            opacity = hiddenInPile ? 0 : Math.max(0, 1 - clampedLayer * opacityStep)
          } else {
            translateY = index === 0 ? 0 : frontHeight - itemHeight + clampedLayer * peekOffset
            scale = Math.max(0.78, 1 - clampedLayer * scaleStep)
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
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: isExpanded ? `${Math.min(index, 6) * 18}ms` : "0ms",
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
            <Button type="button" size="xs" variant="outline" effect="frost" startIcon={<IconX />} onClick={onClearAll}>
              Clear all ({count})
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
