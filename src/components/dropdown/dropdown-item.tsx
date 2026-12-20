"use client"

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { useDropdown } from "./dropdown-context"

/**
 * Shared class-variance-authority definition for {@link DropdownItem} variants.
 */
export const dropdownItemVariants = cva(
  [
    "relative flex w-full cursor-pointer items-center gap-2 rounded-(--radius-sm) px-2 py-1.5 text-start text-sm",
    "transition-colors duration-100 outline-none select-none",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "text-(--foreground) hover:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_16%,transparent)] hover:text-(--color-primary-vibrant) focus-visible:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_16%,transparent)] focus-visible:text-(--color-primary-vibrant)",
        destructive:
          "text-(--color-negative-vibrant) hover:bg-[color-mix(in_srgb,var(--color-negative-vibrant)_14%,transparent)] focus-visible:bg-[color-mix(in_srgb,var(--color-negative-vibrant)_14%,transparent)]",
      },
      inset: {
        true: "ps-7",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      inset: false,
    },
  }
)

/**
 * Props accepted by {@link DropdownItem}.
 */
export interface DropdownItemProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Visual variant. Defaults to `"default"`. */
  variant?: "default" | "destructive"
  /** Adds leading inset padding to align with checkbox/radio items. */
  inset?: boolean
  /** Callback invoked when the item is activated. */
  onSelect?: () => void
  /** Keeps the menu open after selecting this item. Defaults to `false`. */
  keepOpen?: boolean
}

/**
 * Actionable menu item inside {@link DropdownContent} or {@link DropdownSubContent}.
 */
export function DropdownItem({ className, variant = "default", inset = false, onSelect, keepOpen = false, onClick, ...props }: DropdownItemProps) {
  const { setOpen } = useDropdown()

  return (
    <button
      type="button"
      role="menuitem"
      data-slot="dropdown-item"
      data-variant={variant}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        onSelect?.()
        if (!keepOpen) setOpen(false)
      }}
      className={cn(dropdownItemVariants({ variant, inset }), className)}
      {...props}
    />
  )
}
