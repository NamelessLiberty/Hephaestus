"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

interface RadioGroupContextValue {
  value?: string
  onValueChange: (value: string) => void
  name?: string
  disabled?: boolean
  invalid?: boolean
  groupRef: React.RefObject<HTMLDivElement | null>
  orientation: "vertical" | "horizontal"
  firstValue?: string
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null)

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  disabled?: boolean
  invalid?: boolean
  orientation?: "vertical" | "horizontal"
}

/**
 * WAI-ARIA APG compliant RadioGroup with roving `tabIndex`, arrow-key navigation
 * (respecting RTL in horizontal orientation), and form validation attributes.
 */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  invalid,
  orientation = "vertical",
  className,
  children,
  onKeyDown,
  ...props
}: RadioGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal
  const groupRef = React.useRef<HTMLDivElement>(null)
  const [firstValue, setFirstValue] = React.useState<string | undefined>(undefined)

  React.useEffect(() => {
    const first = groupRef.current?.querySelector<HTMLButtonElement>('[role="radio"]:not([disabled])')
    setFirstValue(first?.dataset.value)
  }, [children])

  const handleChange = React.useCallback(
    (next: string) => {
      if (!isControlled) setInternal(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    const items = Array.from(groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not([disabled])') ?? [])
    if (items.length === 0) return
    const idx = items.indexOf(document.activeElement as HTMLButtonElement)
    const isRtl = groupRef.current ? getComputedStyle(groupRef.current).direction === "rtl" : false
    const nextKeys = orientation === "horizontal" ? (isRtl ? ["ArrowLeft", "ArrowDown"] : ["ArrowRight", "ArrowDown"]) : ["ArrowDown", "ArrowRight"]
    const prevKeys = orientation === "horizontal" ? (isRtl ? ["ArrowRight", "ArrowUp"] : ["ArrowLeft", "ArrowUp"]) : ["ArrowUp", "ArrowLeft"]

    let target: HTMLButtonElement | undefined
    if (nextKeys.includes(e.key)) {
      e.preventDefault()
      target = items[(idx + 1) % items.length]
    } else if (prevKeys.includes(e.key)) {
      e.preventDefault()
      target = items[(idx - 1 + items.length) % items.length]
    } else if (e.key === "Home") {
      e.preventDefault()
      target = items[0]
    } else if (e.key === "End") {
      e.preventDefault()
      target = items[items.length - 1]
    }
    if (target) {
      target.focus()
      const nextVal = target.dataset.value
      if (nextVal !== undefined) handleChange(nextVal)
    }
  }

  return (
    <RadioGroupContext.Provider value={{ value: current, onValueChange: handleChange, name, disabled, invalid, groupRef, orientation, firstValue }}>
      <div
        ref={groupRef}
        role="radiogroup"
        aria-orientation={orientation}
        aria-invalid={invalid || undefined}
        data-slot="radio-group"
        onKeyDown={handleKeyDown}
        className={cn(orientation === "horizontal" ? "flex flex-wrap gap-3" : "grid gap-2.5", className)}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  )
}

export interface RadioGroupItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string
}

export function RadioGroupItem({ value, disabled, className, children, onClick, ...props }: RadioGroupItemProps) {
  const ctx = React.useContext(RadioGroupContext)
  const checked = ctx?.value === value
  const isDisabled = disabled ?? ctx?.disabled ?? false
  const isTabStop = checked || (ctx?.value === undefined && ctx?.firstValue === value)

  return (
    <button
      type="button"
      role="radio"
      tabIndex={isTabStop ? 0 : -1}
      aria-checked={checked}
      disabled={isDisabled}
      data-slot="radio-group-item"
      data-value={value}
      data-state={checked ? "checked" : "unchecked"}
      onClick={(e) => {
        if (!isDisabled) ctx?.onValueChange(value)
        onClick?.(e)
      }}
      className={cn(
        "touch-target pressable group/radio inline-flex items-center gap-2 rounded-(--radius-sm) text-start text-sm text-foreground outline-none focus-visible:shadow-(--focus-ring) disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full border-0 transition-all duration-150",
          checked
            ? "bg-primary shadow-[0_2px_8px_-2px_color-mix(in_srgb,var(--primary)_55%,transparent)]"
            : "bg-(--surface-well-control) group-hover/radio:bg-accent"
        )}
      >
        {checked ? <span className="size-2 rounded-full bg-primary-foreground" /> : null}
      </span>
      {children}
      {ctx?.name ? <input type="radio" name={ctx.name} value={value} checked={checked} readOnly tabIndex={-1} aria-hidden="true" className="sr-only" /> : null}
    </button>
  )
}
