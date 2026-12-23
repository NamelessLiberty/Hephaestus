"use client"

import * as React from "react"
import { IconSelector } from "../../icons"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { useSelect } from "./select-context"
import type { SelectSize } from "./select-context"

/**
 * Class-variance-authority definition for {@link SelectTrigger}.
 */
export const selectTriggerVariants = cva(
  [
    "flex w-full cursor-pointer items-center justify-between gap-2 rounded-(--radius-md) border border-transparent bg-(--surface-well) bg-clip-padding",
    "text-start text-foreground whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-150 outline-none select-none",
    "hover:bg-(--surface-well-hover)",
    "focus-visible:bg-surface focus-visible:border-primary/70 focus-visible:shadow-(--focus-ring)",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-negative aria-invalid:shadow-[0_0_0_3px_color-mix(in_srgb,var(--negative)_18%,transparent)]",
  ].join(" "),
  {
    variants: {
      size: {
        s: "h-7 px-3 text-xs",
        m: "h-9 px-3.5 text-sm",
        l: "h-10.5 px-4 text-sm",
      },
    },
    defaultVariants: {
      size: "m",
    },
  }
)

/**
 * Props accepted by {@link SelectTrigger}.
 */
export interface SelectTriggerProps extends React.ComponentPropsWithoutRef<"button">, VariantProps<typeof selectTriggerVariants> {
  /** Trigger height and typography size. Defaults to `"m"`. */
  size?: SelectSize
  /** Whether to render the trailing selector icon. Defaults to `true`. */
  showIcon?: boolean
}

/**
 * Combobox button that opens or closes {@link SelectContent}.
 */
export function SelectTrigger({ className, size = "m", showIcon = true, disabled, onClick, children, ...props }: SelectTriggerProps) {
  const { open, setOpen, disabled: selectDisabled, invalid, triggerRef } = useSelect()
  const isDisabled = disabled ?? selectDisabled

  return (
    <button
      ref={triggerRef}
      type="button"
      role="combobox"
      aria-controls=""
      aria-expanded={open}
      aria-invalid={invalid || undefined}
      disabled={isDisabled}
      data-slot="select-trigger"
      data-size={size}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          setOpen(!open)
        }
      }}
      className={cn(selectTriggerVariants({ size }), className)}
      {...props}
    >
      {children}
      {showIcon ? <IconSelector className="size-4 pointer-events-none shrink-0 text-grey" /> : null}
    </button>
  )
}
