"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Supported sizes for {@link Switch}.
 */
export type SwitchSize = "s" | "m" | "l"

/**
 * Supported active color variants for {@link Switch}.
 */
export type SwitchVariant = "primary" | "secondary" | "dim"

/**
 * Class-variance-authority definition for {@link Switch} track.
 */
export const switchVariants = cva(
  [
    "group/switch pressable relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-border",
    "transition-colors duration-150 outline-none select-none motion-reduce:transition-none",
    "bg-accent data-[state=unchecked]:bg-muted",
    "focus-visible:shadow-(--focus-ring)",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-[color-mix(in_srgb,var(--destructive)_25%,transparent)]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        secondary: "data-[state=checked]:border-secondary data-[state=checked]:bg-secondary",
        dim: "data-[state=checked]:border-border-strong data-[state=checked]:bg-accent",
      },
      size: {
        s: "h-4 w-7",
        m: "h-5 w-9",
        l: "h-6 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "m",
    },
  }
)

const switchThumbVariants = cva(["pointer-events-none block rounded-full bg-foreground shadow-(--shadow-sm) transition-transform duration-150 motion-reduce:transition-none group-data-[state=checked]/switch:bg-primary-foreground", "translate-x-0.5 rtl:-translate-x-0.5"].join(" "), {
  variants: {
    size: {
      s: "size-3 group-data-[state=checked]/switch:translate-x-3.5 rtl:group-data-[state=checked]/switch:-translate-x-3.5",
      m: "size-4 group-data-[state=checked]/switch:translate-x-4.5 rtl:group-data-[state=checked]/switch:-translate-x-4.5",
      l: "size-5 group-data-[state=checked]/switch:translate-x-5.5 rtl:group-data-[state=checked]/switch:-translate-x-5.5",
    },
  },
  defaultVariants: {
    size: "m",
  },
})

/**
 * Props accepted by {@link Switch}.
 */
export interface SwitchProps extends Omit<React.ComponentPropsWithoutRef<"button">, "onChange">, VariantProps<typeof switchVariants> {
  /** Controlled checked state. */
  checked?: boolean
  /** Initial uncontrolled checked state. Defaults to `false`. */
  defaultChecked?: boolean
  /** Callback invoked when the checked state changes. */
  onCheckedChange?: (checked: boolean) => void
  /** Active color variant. Defaults to `"primary"`. */
  variant?: SwitchVariant
  /** Switch size. Defaults to `"m"`. */
  size?: SwitchSize
  /** Marks the switch as invalid. */
  invalid?: boolean
  /** Optional form field name; renders a hidden input when provided. */
  name?: string
}

/**
 * Accessible two-state toggle switch with controlled and uncontrolled modes.
 */
export function Switch({ className, variant = "primary", size = "m", checked, defaultChecked = false, onCheckedChange, onClick, invalid, name, disabled = false, "aria-invalid": ariaInvalid, ...props }: SwitchProps) {
  const isControlled = checked !== undefined
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
  const isChecked = isControlled ? checked : internalChecked
  const isInvalid = invalid ?? (ariaInvalid === true || ariaInvalid === "true")

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || disabled) return
    const next = !isChecked
    if (!isControlled) setInternalChecked(next)
    onCheckedChange?.(next)
  }

  return (
    <>
      <button
        type="button"
        role="switch"
        data-slot="switch"
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        aria-invalid={isInvalid || undefined}
        disabled={disabled}
        onClick={handleClick}
        className={cn(switchVariants({ variant, size }), className)}
        {...props}
      >
        <span data-slot="switch-thumb" className={cn(switchThumbVariants({ size }))} />
      </button>
      {name ? <input type="hidden" name={name} value={isChecked ? "on" : "off"} /> : null}
    </>
  )
}
