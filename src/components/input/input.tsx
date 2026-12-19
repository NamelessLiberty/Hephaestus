"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { useKeyboardFocus } from "../../hooks/use-keyboard-focus";
import { cn } from "../../lib/utils";

/**
 * Supported visual variants for {@link Input}.
 */
export type InputVariant = "default" | "outline" | "filled" | "ghost";

/**
 * Supported sizes for {@link Input}.
 */
export type InputSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Supported surface effects for {@link Input}.
 */
export type InputEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link Input}.
 */
export const inputVariants = cva(
  [
    "w-full min-w-0 rounded-(--radius-md) border bg-clip-padding text-(--foreground) transition-[color,background-color,border-color,box-shadow] duration-150 outline-none",
    "placeholder:text-(--color-grey-vibrant)",
    "file:inline-flex file:border-0 file:bg-transparent file:font-medium file:text-(--foreground) file:me-2",
    "focus:border-(--color-primary-vibrant) data-[keyboard-focus=true]:ring-2 data-[keyboard-focus=true]:ring-[color-mix(in_srgb,var(--color-primary-vibrant)_25%,transparent)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-(--color-negative-vibrant) aria-invalid:ring-2 aria-invalid:ring-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "border-(--border) bg-(--input-bg) [--input-bg:var(--surface)]",
        outline: "border-(--border) bg-(--input-bg) [--input-bg:transparent]",
        filled: "border-transparent bg-(--input-bg) [--input-bg:var(--accent)]",
        ghost:
          "border-transparent bg-(--input-bg) [--input-bg:transparent] hover:bg-(--accent)/50",
      },
      size: {
        xs: "h-6 px-2 text-xs file:h-4 file:text-xs",
        s: "h-7 px-2.5 text-xs file:h-5 file:text-xs",
        m: "h-8 px-3 text-sm file:h-6 file:text-sm",
        l: "h-10 px-3.5 text-sm file:h-7 file:text-sm",
        xl: "h-12 px-4 text-base file:h-8 file:text-base",
      },
      effect: {
        none: "",
        frost:
          "border-0 bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--input-bg)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "m",
      effect: "none",
    },
  },
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Custom validator signature for {@link Input}.
 * Return `false` or an error message string to mark the input invalid.
 */
export type InputValidator = (
  value: string,
  element: HTMLInputElement,
) => string | boolean | null | undefined;

function runInputValidation(
  el: HTMLInputElement,
  type: string,
  validate: boolean | InputValidator,
): { valid: boolean; message: string } {
  if (!validate) {
    return { valid: true, message: "" };
  }
  if (typeof validate === "function") {
    const result = validate(el.value, el);
    if (typeof result === "string") {
      return result.length > 0
        ? { valid: false, message: result }
        : { valid: true, message: "" };
    }
    if (result === false) {
      return { valid: false, message: "Invalid value." };
    }
  }
  if (!el.validity.valid) {
    return { valid: false, message: el.validationMessage || "Invalid value." };
  }
  if (type === "email" && el.value.length > 0 && !EMAIL_REGEX.test(el.value)) {
    return { valid: false, message: "Please enter a valid email address." };
  }
  return { valid: true, message: "" };
}

/**
 * Props accepted by {@link Input}.
 */
export interface InputProps
  extends
    Omit<React.ComponentPropsWithoutRef<"input">, "size">,
    VariantProps<typeof inputVariants> {
  /** Visual variant. Defaults to `"default"`. */
  variant?: InputVariant;
  /** Input height and typography size. Defaults to `"m"`. */
  size?: InputSize;
  /** Surface effect. Defaults to `"none"`. */
  effect?: InputEffect;
  /** Marks the field as invalid and applies `aria-invalid`. */
  invalid?: boolean;
  /** Enables built-in HTML5 + email/password/number constraint validation on change/blur, or accepts a custom validator. Defaults to `true`. */
  validate?: boolean | InputValidator;
  /** Renders the active validation message below the input when invalid. */
  showError?: boolean;
  /** Callback fired when validation state changes. */
  onValidationChange?: (valid: boolean, message: string) => void;
  /** Native HTML `size` attribute (character width). */
  htmlSize?: number;
}

function useInputValidation(
  type: string,
  validate: boolean | InputValidator,
  onValidationChange?: (valid: boolean, message: string) => void,
) {
  const [validationState, setValidationState] = React.useState({
    valid: true,
    message: "",
  });
  const [interacted, setInteracted] = React.useState(false);

  const evaluate = React.useCallback(
    (el: HTMLInputElement | null) => {
      if (!el) return;
      const next = runInputValidation(el, type, validate);
      setValidationState(next);
      onValidationChange?.(next.valid, next.message);
    },
    [type, validate, onValidationChange],
  );

  return { validationState, interacted, setInteracted, evaluate };
}

/**
 * Styled native text input supporting variants, sizes, border radii, surface effects, and built-in validation.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      className,
      type = "text",
      variant = "default",
      size = "m",
      effect = "none",
      invalid,
      validate = true,
      showError = false,
      onValidationChange,
      htmlSize,
      "aria-invalid": ariaInvalid,
      onPointerDown,
      onFocus,
      onBlur,
      onChange,
      ...props
    },
    ref,
  ) {
    const { validationState, interacted, setInteracted, evaluate } =
      useInputValidation(type, validate, onValidationChange);
    const { keyboardFocusProps } = useKeyboardFocus<HTMLInputElement>();

    const explicitInvalid =
      invalid !== undefined
        ? invalid
        : ariaInvalid === true || ariaInvalid === "true"
          ? true
          : undefined;
    const isInvalid = explicitInvalid ?? (interacted && !validationState.valid);

    const inputElement = (
      <input
        ref={ref}
        type={type}
        size={htmlSize}
        data-slot="input"
        aria-invalid={isInvalid || undefined}
        {...keyboardFocusProps}
        onPointerDown={(e) => {
          keyboardFocusProps.onPointerDown(e);
          onPointerDown?.(e);
        }}
        onFocus={(e) => {
          keyboardFocusProps.onFocus(e);
          onFocus?.(e);
        }}
        onChange={(e) => {
          if (!interacted && e.currentTarget.value.length > 0)
            setInteracted(true);
          evaluate(e.currentTarget);
          onChange?.(e);
        }}
        onBlur={(e) => {
          keyboardFocusProps.onBlur(e);
          setInteracted(true);
          evaluate(e.currentTarget);
          onBlur?.(e);
        }}
        className={cn(inputVariants({ variant, size, effect }), className)}
        {...props}
      />
    );

    if (!showError) return inputElement;

    return (
      <div className="space-y-1 w-full">
        {inputElement}
        {isInvalid && validationState.message ? (
          <p role="alert" className="text-xs text-(--color-negative-vibrant)">
            {validationState.message}
          </p>
        ) : null}
      </div>
    );
  },
);
