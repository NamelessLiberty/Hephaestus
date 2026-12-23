"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { toggleVariants } from "../toggle/toggle"
import type { ToggleSize, ToggleVariant } from "../toggle/toggle"

interface ToggleGroupContextValue {
  values: string[]
  toggle: (value: string) => void
  variant?: ToggleVariant
  size?: ToggleSize
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null)

export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple"
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string | string[]) => void
  variant?: ToggleVariant
  size?: ToggleSize
}

function normalize(val: string | string[] | undefined): string[] {
  if (val === undefined) return []
  return Array.isArray(val) ? val : [val]
}

export function ToggleGroup({ type = "single", value, defaultValue, onValueChange, variant = "ghost", size = "s", className, children, ...props }: ToggleGroupProps) {
  const [internal, setInternal] = React.useState<string[]>(() => normalize(defaultValue))
  const isControlled = value !== undefined
  const values = isControlled ? normalize(value) : internal
  const groupRef = React.useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = React.useState<{ left: number; width: number } | null>(null)

  const toggle = React.useCallback(
    (itemValue: string) => {
      const active = values.includes(itemValue)
      const next = type === "single" ? (active ? [] : [itemValue]) : active ? values.filter((v) => v !== itemValue) : [...values, itemValue]

      if (!isControlled) setInternal(next)
      onValueChange?.(type === "single" ? (next[0] ?? "") : next)
    },
    [isControlled, onValueChange, type, values]
  )

  React.useLayoutEffect(() => {
    const el = groupRef.current
    if (!el || type !== "single") {
      setIndicator(null)
      return
    }
    const update = () => {
      const active = el.querySelector<HTMLElement>('[data-slot="toggle-group-item"][aria-pressed="true"]')
      if (!active) {
        setIndicator(null)
        return
      }
      setIndicator({ left: active.offsetLeft, width: active.offsetWidth })
    }
    update()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null
    ro?.observe(el)
    return () => ro?.disconnect()
  }, [type, values, children])

  return (
    <ToggleGroupContext.Provider value={{ values, toggle, variant, size }}>
      <div
        ref={groupRef}
        role="group"
        data-slot="toggle-group"
        className={cn("relative inline-flex items-center gap-0.5 rounded-(--radius-md) bg-(--surface-low) p-1", className)}
        {...props}
      >
        {type === "single" && indicator ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1 left-0 rounded-(--radius-sm) bg-primary transition-[transform,width] duration-250 ease-(--ease-expressive) motion-reduce:transition-none"
            style={{ width: `${indicator.width}px`, transform: `translate3d(${indicator.left}px, 0, 0)` }}
          />
        ) : null}
        {children}
      </div>
    </ToggleGroupContext.Provider>
  )
}

export interface ToggleGroupItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string
  variant?: ToggleVariant
  size?: ToggleSize
}

export function ToggleGroupItem({ value, variant, size, className, children, onClick, ...props }: ToggleGroupItemProps) {
  const ctx = React.useContext(ToggleGroupContext)
  const pressed = ctx?.values.includes(value) ?? false

  return (
    <button
      type="button"
      data-slot="toggle-group-item"
      aria-pressed={pressed}
      data-state={pressed ? "on" : "off"}
      onClick={(e) => {
        ctx?.toggle(value)
        onClick?.(e)
      }}
      className={cn(
        toggleVariants({
          variant: variant ?? ctx?.variant ?? "ghost",
          size: size ?? ctx?.size ?? "s",
        }),
        "relative z-10 rounded-(--radius-sm) border-0 bg-transparent hover:bg-transparent data-[state=on]:rounded-(--radius-sm) data-[state=on]:bg-transparent data-[state=on]:text-primary-foreground",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
