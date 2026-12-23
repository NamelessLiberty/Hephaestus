"use client"

import * as React from "react"
import { IconCheck, IconMinus } from "../../icons"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Supported active color variants for {@link Checkbox}.
 */
export type CheckboxVariant = "primary" | "secondary" | "dim"

/**
 * Supported size presets for {@link Checkbox}.
 */
export type CheckboxSize = "s" | "m" | "l"

/**
 * Class-variance-authority definition for {@link Checkbox}.
 */
export const checkboxVariants = cva(
  [
    "peer pressable relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--radius-xs) border border-border bg-surface",
    "transition-all duration-150 outline-none select-none motion-reduce:transition-none",
    "after:absolute after:-inset-x-2 after:-inset-y-2",
    "hover:border-border-strong",
    "focus-visible:shadow-(--focus-ring)",
    "group-has-[:focus-visible]/field-label:ring-0",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "group-has-disabled/field:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-[color-mix(in_srgb,var(--destructive)_25%,transparent)]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        secondary:
          "data-checked:border-secondary data-checked:bg-secondary data-checked:text-secondary-foreground data-[state=indeterminate]:border-secondary data-[state=indeterminate]:bg-secondary data-[state=indeterminate]:text-secondary-foreground",
        dim: "data-checked:border-border-strong data-checked:bg-muted data-checked:text-foreground data-[state=indeterminate]:border-border-strong data-[state=indeterminate]:bg-muted data-[state=indeterminate]:text-foreground",
      },
      size: {
        s: "size-4 [&_svg]:size-3",
        m: "size-5 [&_svg]:size-3.5",
        l: "size-6 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "m",
    },
  }
)

/**
 * Props accepted by {@link Checkbox}.
 */
export type CheckboxProps = Omit<React.ComponentPropsWithoutRef<"button">, "onChange"> &
  VariantProps<typeof checkboxVariants> & {
    /** Controlled checked state. */
    checked?: boolean
    /** Initial uncontrolled checked state. Defaults to `false`. */
    defaultChecked?: boolean
    /** Displays an indeterminate mixed dash instead of a check mark. */
    indeterminate?: boolean
    /** Callback invoked when the checked state changes. */
    onCheckedChange?: (checked: boolean) => void
    /** Active color variant. Defaults to `"primary"`. */
    variant?: CheckboxVariant
    /** Checkbox size preset. Defaults to `"m"`. */
    size?: CheckboxSize
    /** Marks the checkbox as invalid. */
    invalid?: boolean
    /** Optional form field name; renders a hidden input when provided. */
    name?: string
    /** Optional value submitted with the hidden form input. Defaults to `"on"`. */
    value?: string
  }

/**
 * Accessible checkbox control supporting controlled, uncontrolled, and indeterminate states.
 */
export function Checkbox({ className, variant = "primary", size = "m", checked, defaultChecked = false, indeterminate = false, onCheckedChange, disabled = false, invalid = false, name, value = "on", onClick, ...props }: CheckboxProps) {
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState(defaultChecked)
  const isControlled = checked !== undefined
  const isChecked = isControlled ? checked : uncontrolledChecked
  const state = indeterminate ? "indeterminate" : isChecked ? "checked" : "unchecked"

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || disabled) {
      return
    }
    const next = indeterminate ? true : !isChecked
    if (!isControlled) {
      setUncontrolledChecked(next)
    }
    onCheckedChange?.(next)
  }

  return (
    <>
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : isChecked}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        data-slot="checkbox"
        data-state={state}
        data-checked={isChecked ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        className={cn(checkboxVariants({ variant, size }), className)}
        onClick={handleClick}
        {...props}
      >
        <span data-slot="checkbox-indicator" className="grid place-content-center text-current transition-none">
          {indeterminate ? <IconMinus stroke={2.5} aria-hidden="true" /> : isChecked ? <IconCheck stroke={2.5} aria-hidden="true" /> : null}
        </span>
      </button>
      {name !== undefined ? <input type="checkbox" name={name} value={value} checked={isChecked} disabled={disabled} onChange={() => undefined} tabIndex={-1} aria-hidden="true" className="sr-only" /> : null}
    </>
  )
}
