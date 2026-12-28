"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { useKeyboardFocus } from "../../hooks/use-keyboard-focus"
import { IconChevronDown, IconChevronUp } from "../../icons"
import { cn } from "../../lib/utils"
import { Tooltip } from "../tooltip/tooltip"
import { TooltipContent } from "../tooltip/tooltip-content"
import { TooltipTrigger } from "../tooltip/tooltip-trigger"

/**
 * Supported visual variants for {@link Input}.
 */
export type InputVariant = "default" | "outline" | "filled" | "ghost"

/**
 * Supported sizes for {@link Input}.
 */
export type InputSize = "xs" | "s" | "m" | "l" | "xl"

/**
 * Supported surface effects for {@link Input}.
 */
export type InputEffect = "none" | "frost"

/**
 * Class-variance-authority definition for {@link Input}.
 */
export const inputVariants = cva(
  [
    "w-full min-w-0 rounded-(--radius-md) border bg-clip-padding text-foreground transition-[color,background-color,border-color,box-shadow] duration-150 outline-none",
    "placeholder:text-muted-foreground",
    "file:inline-flex file:border-0 file:bg-transparent file:font-medium file:text-foreground file:me-2",
    "focus:bg-surface focus:border-primary",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:not(:focus):border-negative",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border-transparent bg-(--input-bg) [--input-bg:var(--surface-well)] hover:bg-(--surface-well-hover)",
        outline: "border-border bg-(--input-bg) [--input-bg:transparent] hover:border-border-strong",
        filled: "border-transparent bg-(--input-bg) [--input-bg:var(--surface-well-control)]",
        ghost: "border-transparent bg-(--input-bg) [--input-bg:transparent] hover:bg-(--surface-well)",
      },
      size: {
        xs: "h-6 px-2 text-xs file:h-4 file:text-xs",
        s: "h-7 px-2.5 text-xs file:h-5 file:text-xs",
        m: "h-9 px-3.5 text-sm file:h-6 file:text-sm",
        l: "h-10.5 px-4 text-sm file:h-7 file:text-sm",
        xl: "h-12 px-4.5 text-base file:h-8 file:text-base",
      },
      effect: {
        none: "",
        frost: "frost",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "m",
      effect: "none",
    },
  }
)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Custom validator signature for {@link Input}.
 * Return `false` or an error message string to mark the input invalid.
 */
export type InputValidator = (value: string, element: HTMLInputElement) => string | boolean | null | undefined

function runInputValidation(el: HTMLInputElement, type: string, validate: boolean | InputValidator): { valid: boolean; message: string } {
  if (!validate) {
    return { valid: true, message: "" }
  }
  if (typeof validate === "function") {
    const result = validate(el.value, el)
    if (typeof result === "string") {
      return result.length > 0 ? { valid: false, message: result } : { valid: true, message: "" }
    }
    if (result === false) {
      return { valid: false, message: "Invalid value." }
    }
  }
  if (!el.validity.valid) {
    return { valid: false, message: el.validationMessage || "Invalid value." }
  }
  if (type === "email" && el.value.length > 0 && !EMAIL_REGEX.test(el.value)) {
    return { valid: false, message: "Please enter a valid email address." }
  }
  return { valid: true, message: "" }
}

/**
 * Props accepted by {@link Input}.
 */
export interface InputProps extends Omit<React.ComponentPropsWithoutRef<"input">, "size">, VariantProps<typeof inputVariants> {
  /** Visual variant. Defaults to `"default"`. */
  variant?: InputVariant
  /** Input height and typography size. Defaults to `"m"`. */
  size?: InputSize
  /** Surface effect. Defaults to `"none"`. */
  effect?: InputEffect
  /** Marks the field as invalid and applies `aria-invalid`. */
  invalid?: boolean
  /** Enables built-in HTML5 + email/password/number constraint validation on change/blur, or accepts a custom validator. Defaults to `true`. */
  validate?: boolean | InputValidator
  /** Renders the active validation message below the input when invalid. */
  showError?: boolean
  /** Callback fired when validation state changes. */
  onValidationChange?: (valid: boolean, message: string) => void
  /** Native HTML `size` attribute (character width). */
  htmlSize?: number
}

function useInputValidation(type: string, validate: boolean | InputValidator, onValidationChange?: (valid: boolean, message: string) => void) {
  const [validationState, setValidationState] = React.useState({
    valid: true,
    message: "",
  })
  const [interacted, setInteracted] = React.useState(false)

  const evaluate = React.useCallback(
    (el: HTMLInputElement | null) => {
      if (!el) return
      const next = runInputValidation(el, type, validate)
      setValidationState(next)
      onValidationChange?.(next.valid, next.message)
    },
    [type, validate, onValidationChange]
  )

  return { validationState, interacted, setInteracted, evaluate }
}

function stepNumberInput(el: HTMLInputElement, direction: 1 | -1) {
  const rawStep = el.step && el.step !== "any" ? Number(el.step) : 1
  const step = Number.isFinite(rawStep) && rawStep > 0 ? rawStep : 1
  const hasMin = el.min !== "" && Number.isFinite(Number(el.min))
  const hasMax = el.max !== "" && Number.isFinite(Number(el.max))
  const min = hasMin ? Number(el.min) : -Infinity
  const max = hasMax ? Number(el.max) : Infinity

  const parsed = el.value === "" ? NaN : Number(el.value)
  let next: number
  if (!Number.isFinite(parsed)) {
    next = direction === 1 ? (hasMin ? min : 0) : hasMax ? max : 0
  } else {
    next = parsed + direction * step
  }

  const decimals = (String(step).split(".")[1] ?? "").length
  if (decimals > 0) {
    next = Number(next.toFixed(decimals))
  }
  next = Math.min(max, Math.max(min, next))

  const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set
  if (nativeSetter) {
    nativeSetter.call(el, String(next))
  } else {
    el.value = String(next)
  }
  el.dispatchEvent(new Event("input", { bubbles: true }))
}

/**
 * Styled native text input supporting variants, sizes, border radii, surface effects, built-in validation,
 * and custom accessible increment/decrement stepper buttons for `type="number"`.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type = "text", variant = "default", size = "m", effect = "none", invalid, validate = true, showError = false, onValidationChange, htmlSize, "aria-invalid": ariaInvalid, onPointerDown, onFocus, onBlur, onChange, ...props },
  forwardedRef
) {
  const innerRef = React.useRef<HTMLInputElement | null>(null)
  const { validationState, interacted, setInteracted, evaluate } = useInputValidation(type, validate, onValidationChange)
  const { keyboardFocusProps } = useKeyboardFocus<HTMLInputElement>()

  const assignRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      innerRef.current = node
      if (typeof forwardedRef === "function") {
        forwardedRef(node)
      } else if (forwardedRef) {
        forwardedRef.current = node
      }
    },
    [forwardedRef]
  )

  const explicitInvalid = invalid !== undefined ? invalid : ariaInvalid === true || ariaInvalid === "true" ? true : undefined
  const isInvalid = explicitInvalid ?? (interacted && !validationState.valid)
  const isNumber = type === "number"
  const stepDisabled = Boolean(props.disabled || props.readOnly)

  const handleStep = (direction: 1 | -1) => {
    const el = innerRef.current
    if (!el || stepDisabled) return
    stepNumberInput(el, direction)
    evaluate(el)
    el.focus()
  }

  const inputElement = isNumber ? (
    <div
      data-slot="input-number"
      className={cn(
        inputVariants({ variant, size, effect }),
        "inline-flex items-center overflow-hidden pe-0 ps-0 focus-within:bg-surface focus-within:border-primary",
        isInvalid && "not-focus-within:border-negative",
        props.disabled && "pointer-events-none cursor-not-allowed opacity-50",
        className
      )}
    >
      <input
        ref={assignRef}
        type="number"
        size={htmlSize}
        data-slot="input"
        aria-invalid={isInvalid || undefined}
        {...keyboardFocusProps}
        onPointerDown={(e) => {
          keyboardFocusProps.onPointerDown(e)
          onPointerDown?.(e)
        }}
        onFocus={(e) => {
          keyboardFocusProps.onFocus(e)
          onFocus?.(e)
        }}
        onChange={(e) => {
          if (!interacted && e.currentTarget.value.length > 0) setInteracted(true)
          evaluate(e.currentTarget)
          onChange?.(e)
        }}
        onBlur={(e) => {
          keyboardFocusProps.onBlur(e)
          setInteracted(true)
          evaluate(e.currentTarget)
          onBlur?.(e)
        }}
        className={cn(
          "h-full w-full min-w-0 flex-1 bg-transparent text-inherit font-inherit outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed [text-align:inherit] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
          size === "xs" ? "ps-2 pe-1" : size === "s" ? "ps-2 pe-1" : size === "l" ? "ps-3 pe-1" : size === "xl" ? "ps-3.5 pe-1.5" : "ps-2.5 pe-1"
        )}
        {...props}
      />
      <div className="flex shrink-0 flex-col self-stretch border-s border-border/50">
        <Tooltip>
          <TooltipTrigger className="flex flex-1">
            <button
              type="button"
              tabIndex={-1}
              disabled={stepDisabled}
              aria-label="Increase value"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleStep(1)}
              className="flex w-5 flex-1 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-surface-well-hover hover:text-foreground active:bg-primary/15 active:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <IconChevronUp className="size-2.5" aria-hidden="true" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Increase</TooltipContent>
        </Tooltip>
        <div className="h-px w-full bg-border/50" aria-hidden="true" />
        <Tooltip>
          <TooltipTrigger className="flex flex-1">
            <button
              type="button"
              tabIndex={-1}
              disabled={stepDisabled}
              aria-label="Decrease value"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleStep(-1)}
              className="flex w-5 flex-1 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-surface-well-hover hover:text-foreground active:bg-primary/15 active:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <IconChevronDown className="size-2.5" aria-hidden="true" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Decrease</TooltipContent>
        </Tooltip>
      </div>
    </div>
  ) : (
    <input
      ref={assignRef}
      type={type}
      size={htmlSize}
      data-slot="input"
      aria-invalid={isInvalid || undefined}
      {...keyboardFocusProps}
      onPointerDown={(e) => {
        keyboardFocusProps.onPointerDown(e)
        onPointerDown?.(e)
      }}
      onFocus={(e) => {
        keyboardFocusProps.onFocus(e)
        onFocus?.(e)
      }}
      onChange={(e) => {
        if (!interacted && e.currentTarget.value.length > 0) setInteracted(true)
        evaluate(e.currentTarget)
        onChange?.(e)
      }}
      onBlur={(e) => {
        keyboardFocusProps.onBlur(e)
        setInteracted(true)
        evaluate(e.currentTarget)
        onBlur?.(e)
      }}
      className={cn(inputVariants({ variant, size, effect }), className)}
      {...props}
    />
  )

  if (!showError) return inputElement

  return (
    <div className="space-y-1 w-full">
      {inputElement}
      {isInvalid && validationState.message ? (
        <p role="alert" className="text-xs text-negative">
          {validationState.message}
        </p>
      ) : null}
    </div>
  )
})
