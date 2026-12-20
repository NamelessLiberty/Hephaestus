"use client"

import * as React from "react"
import { IconChevronRight } from "../../icons"

import { cn } from "../../lib/utils"
import { useDropdownSub } from "./dropdown-context"
import { dropdownItemVariants } from "./dropdown-item"

/**
 * Props accepted by {@link DropdownSubTrigger}.
 */
export interface DropdownSubTriggerProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Adds leading inset padding. */
  inset?: boolean
}

/**
 * Menu item that opens a nested {@link DropdownSubContent}.
 */
export function DropdownSubTrigger({ className, inset = false, onClick, children, ...props }: DropdownSubTriggerProps) {
  const { open, setOpen, subTriggerRef } = useDropdownSub()

  return (
    <button
      ref={subTriggerRef}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={open}
      data-slot="dropdown-sub-trigger"
      data-state={open ? "open" : "closed"}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          setOpen(!open)
        }
      }}
      className={cn(
        dropdownItemVariants({ variant: "default", inset }),
        open && "bg-[color-mix(in_srgb,var(--color-primary-vibrant)_16%,transparent)] text-(--color-primary-vibrant)",
        className
      )}
      {...props}
    >
      {children}
      <IconChevronRight className="size-4 ms-auto text-(--color-grey-vibrant)" />
    </button>
  )
}
