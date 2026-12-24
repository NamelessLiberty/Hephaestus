"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { Input } from "../input/input"
import type { InputProps } from "../input/input"
import { useInputGroup } from "./input-group-context"

/**
 * Props accepted by {@link InputGroupInput}.
 */
export type InputGroupInputProps = InputProps

/**
 * Borderless {@link Input} designed to sit inside an {@link InputGroup}.
 */
export const InputGroupInput = React.forwardRef<HTMLInputElement, InputGroupInputProps>(function InputGroupInput({ className, size, disabled, invalid, ...props }, ref) {
  const group = useInputGroup()

  return (
    <Input
      ref={ref}
      data-slot="input-group-control"
      variant="ghost"
      size={size ?? group?.size ?? "m"}
      disabled={disabled ?? group?.disabled}
      invalid={invalid ?? group?.invalid}
      className={cn(
        "flex-1 rounded-(--radius-md) border-0 bg-transparent shadow-none hover:border-transparent hover:bg-transparent focus:border-transparent focus:bg-transparent focus-visible:border-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 data-[keyboard-focus=true]:ring-0",
        className
      )}
      {...props}
    />
  )
})
