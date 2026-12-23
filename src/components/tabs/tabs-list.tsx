"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { TabsListContext, useTabs } from "./tabs-context"
import type { TabsSize, TabsVariant } from "./tabs-context"

/**
 * Class-variance-authority definition for {@link TabsList}.
 */
export const tabsListVariants = cva("group/tabs-list inline-flex items-center text-muted-foreground select-none", {
  variants: {
    variant: {
      default: "gap-2 pb-0 group-data-[orientation=vertical]/tabs:pe-2 border-b border-border-subtle bg-transparent group-data-[orientation=vertical]/tabs:border-e group-data-[orientation=vertical]/tabs:border-b-0",
      line: "gap-2 pb-0 group-data-[orientation=vertical]/tabs:pe-2 border-b border-border-subtle bg-transparent group-data-[orientation=vertical]/tabs:border-e group-data-[orientation=vertical]/tabs:border-b-0",
      pill: "p-1 gap-1 rounded-(--radius-md) bg-(--surface-well)",
    },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col items-stretch",
    },
    fullWidth: {
      true: "w-full",
      false: "w-fit",
    },
  },
  defaultVariants: {
    variant: "default",
    orientation: "horizontal",
    fullWidth: false,
  },
})

/**
 * Props accepted by {@link TabsList}.
 */
export interface TabsListProps extends React.ComponentPropsWithoutRef<"div">, Omit<VariantProps<typeof tabsListVariants>, "orientation"> {
  /** Visual variant. Defaults to `"default"`. */
  variant?: TabsVariant
  /** Trigger size propagated to {@link TabsTrigger} children. Defaults to `"m"`. */
  size?: TabsSize
  /** Stretches the tab list to full container width. */
  fullWidth?: boolean
}

/**
 * Keyboard-navigable container of {@link TabsTrigger} buttons.
 */
export function TabsList({ className, variant = "default", size = "m", fullWidth = false, onKeyDown, children, ...props }: TabsListProps) {
  const { orientation, value } = useTabs()
  const listRef = React.useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = React.useState<{ left: number; top: number; width: number; height: number } | null>(null)

  React.useLayoutEffect(() => {
    const el = listRef.current
    if (!el) return
    const update = () => {
      const active = el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
      if (!active) {
        setIndicator(null)
        return
      }
      setIndicator({
        left: active.offsetLeft,
        top: active.offsetTop,
        width: active.offsetWidth,
        height: active.offsetHeight,
      })
    }
    update()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null
    ro?.observe(el)
    return () => ro?.disconnect()
  }, [value, children, variant, orientation])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented || !listRef.current) return
    const triggers = Array.from(listRef.current.querySelectorAll<HTMLButtonElement>("[role=tab]:not([disabled])"))
    const currentIndex = triggers.indexOf(document.activeElement as HTMLButtonElement)
    if (currentIndex === -1 || triggers.length === 0) return

    const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown"
    const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp"
    let nextIdx: number | null = null
    if (e.key === nextKey) nextIdx = (currentIndex + 1) % triggers.length
    else if (e.key === prevKey) nextIdx = (currentIndex - 1 + triggers.length) % triggers.length
    else if (e.key === "Home") nextIdx = 0
    else if (e.key === "End") nextIdx = triggers.length - 1

    if (nextIdx !== null) {
      e.preventDefault()
      triggers[nextIdx]?.focus()
      triggers[nextIdx]?.click()
    }
  }

  const contextValue = React.useMemo(() => ({ variant, size }), [variant, size])

  return (
    <TabsListContext.Provider value={contextValue}>
      <div
        ref={listRef}
        role="tablist"
        aria-orientation={orientation}
        data-slot="tabs-list"
        data-variant={variant}
        data-size={size}
        onKeyDown={handleKeyDown}
        className={cn("relative", tabsListVariants({ variant, orientation, fullWidth }), className)}
        {...props}
      >
        {indicator ? (
          variant === "pill" ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 rounded-(--radius-sm) bg-surface shadow-(--shadow-sm) transition-[transform,width,height] duration-250 ease-(--ease-expressive) motion-reduce:transition-none"
              style={{
                width: `${indicator.width}px`,
                height: `${indicator.height}px`,
                transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
              }}
            />
          ) : orientation === "horizontal" ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[3px] rounded-full bg-primary transition-[transform,width] duration-250 ease-(--ease-expressive) motion-reduce:transition-none"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
            />
          ) : (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute end-0 top-0 w-[3px] rounded-full bg-primary transition-[transform,height] duration-250 ease-(--ease-expressive) motion-reduce:transition-none"
              style={{
                height: `${indicator.height}px`,
                transform: `translate3d(0, ${indicator.top}px, 0)`,
              }}
            />
          )
        ) : null}
        {children}
      </div>
    </TabsListContext.Provider>
  )
}
