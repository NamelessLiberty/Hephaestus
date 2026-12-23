"use client"

import * as React from "react"
import { IconCheck } from "../../icons"

import { cn } from "../../lib/utils"
import { useSelect } from "./select-context"

/**
 * Props accepted by {@link SelectItem}.
 */
export interface SelectItemProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Option value emitted on selection. */
  value: string
  /** Optional display text override used by {@link SelectValue}. */
  textValue?: string
  /** Whether to render the trailing checkmark when selected. Defaults to `true`. */
  showCheck?: boolean
}

/**
 * Selectable option inside {@link SelectContent}.
 */
export function SelectItem({ className, value, textValue, showCheck = true, children, onClick, ...props }: SelectItemProps) {
  const { value: selectedValue, selectValue, registerLabel } = useSelect()
  const isSelected = Array.isArray(selectedValue) ? selectedValue.includes(value) : selectedValue === value
  const resolvedLabel = textValue ?? children

  React.useEffect(() => {
    registerLabel(value, resolvedLabel)
  }, [value, resolvedLabel, registerLabel])

  return (
    <button
      type="button"
      role="option"
      tabIndex={-1}
      aria-selected={isSelected}
      data-slot="select-item"
      data-selected={isSelected ? "true" : undefined}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          selectValue(value, resolvedLabel)
        }
      }}
      className={cn(
        "touch-target pressable relative flex w-full cursor-pointer items-center gap-2 rounded-(--radius-sm) py-1.5 ps-2.5 text-start text-sm text-foreground",
        showCheck ? "pe-8" : "pe-2.5",
        "transition-colors duration-100 outline-none select-none",
        "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent",
        "data-[selected=true]:bg-accent/70 data-[selected=true]:font-medium",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="flex-1 truncate">{children}</span>
      {showCheck ? <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">{isSelected ? <IconCheck className="size-3.5 text-primary" aria-hidden="true" /> : null}</span> : null}
    </button>
  )
}
