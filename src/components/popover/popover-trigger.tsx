"use client"

import * as React from "react"

import { Button } from "../button/button"
import type { ButtonElementProps } from "../button/button"
import { usePopover } from "./popover-context"

/**
 * Props accepted by {@link PopoverTrigger}.
 */
export type PopoverTriggerProps = ButtonElementProps

/**
 * Interactive button trigger that toggles its enclosing {@link Popover}.
 */
export function PopoverTrigger({ onClick, ...props }: PopoverTriggerProps) {
  const { open, setOpen, triggerRef, contentId } = usePopover()

  return (
    <span ref={triggerRef} className={props.className?.includes("w-full") ? "inline-flex w-full min-w-0" : "inline-flex"}>
      <Button
        data-slot="popover-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) {
            setOpen(!open)
          }
        }}
        {...props}
      />
    </span>
  )
}
