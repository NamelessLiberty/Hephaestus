"use client"

import * as React from "react"
import { IconEye, IconEyeOff } from "../../icons"
import { useHephaestusI18n } from "../../providers/language-provider"
import { InputGroup } from "../input-group/input-group"
import { InputGroupAddon } from "../input-group/input-group-addon"
import { InputGroupButton } from "../input-group/input-group-button"
import type { InputGroupEffect, InputGroupSize } from "../input-group/input-group-context"
import { InputGroupInput } from "../input-group/input-group-input"
import type { InputGroupInputProps } from "../input-group/input-group-input"
import { Tooltip } from "../tooltip/tooltip"
import { TooltipContent } from "../tooltip/tooltip-content"
import { TooltipTrigger } from "../tooltip/tooltip-trigger"

/**
 * Props accepted by {@link PasswordInput}.
 */
export interface PasswordInputProps extends Omit<InputGroupInputProps, "type" | "size" | "effect"> {
  /** Group size preset. Defaults to `"m"`. */
  size?: InputGroupSize
  /** Group surface effect. Defaults to `"none"`. */
  effect?: InputGroupEffect
  /** Controlled visibility state. */
  revealed?: boolean
  /** Initial uncontrolled visibility state. Defaults to `false`. */
  defaultRevealed?: boolean
  /** Callback fired when visibility is toggled. */
  onRevealedChange?: (revealed: boolean) => void
  /** Automatically reveals the value while the input is focused and hides on blur. Defaults to `false`. */
  revealOnFocus?: boolean
  /** Whether to render the eye visibility toggle button. Defaults to `!revealOnFocus`. */
  showToggle?: boolean
  /** Optional leading addon content inside the group. */
  startAdornment?: React.ReactNode
  /** Optional trailing addon content rendered before the visibility toggle. */
  endAdornment?: React.ReactNode
  /** Optional class name applied to the outer {@link InputGroup}. */
  groupClassName?: string
}

/**
 * Secret/password input built on {@link InputGroup} with an accessible show/hide toggle.
 */
export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  {
    size,
    effect,
    revealed: revealedProp,
    defaultRevealed = false,
    onRevealedChange,
    revealOnFocus = false,
    showToggle = !revealOnFocus,
    startAdornment,
    endAdornment,
    groupClassName,
    disabled,
    invalid,
    className,
    onFocus,
    onBlur,
    ...props
  },
  ref
) {
  const { t } = useHephaestusI18n()
  const [internalRevealed, setInternalRevealed] = React.useState(defaultRevealed)
  const isControlled = revealedProp !== undefined
  const isRevealed = isControlled ? revealedProp : internalRevealed

  const setRevealedState = (next: boolean) => {
    if (!isControlled) {
      setInternalRevealed(next)
    }
    onRevealedChange?.(next)
  }

  const toggleRevealed = () => setRevealedState(!isRevealed)

  return (
    <InputGroup size={size} effect={effect} disabled={disabled} invalid={invalid} className={groupClassName}>
      {startAdornment && <InputGroupAddon align="inline-start">{startAdornment}</InputGroupAddon>}
      <InputGroupInput
        ref={ref}
        type={isRevealed ? "text" : "password"}
        className={className}
        onFocus={(e) => {
          if (revealOnFocus) setRevealedState(true)
          onFocus?.(e)
        }}
        onBlur={(e) => {
          if (revealOnFocus) setRevealedState(false)
          onBlur?.(e)
        }}
        {...props}
      />
      {endAdornment && <InputGroupAddon align="inline-end">{endAdornment}</InputGroupAddon>}
      {showToggle && (
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger>
              <InputGroupButton
                type="button"
                variant="ghost"
                size="icon-xs"
                onMouseDown={(e) => e.preventDefault()}
                onClick={toggleRevealed}
                aria-label={isRevealed ? t("common.hidePassword") : t("common.showPassword")}
                aria-pressed={isRevealed}
              >
                {isRevealed ? <IconEyeOff className="size-3.5" aria-hidden="true" /> : <IconEye className="size-3.5" aria-hidden="true" />}
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>{isRevealed ? t("common.hidePassword") : t("common.showPassword")}</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
})
