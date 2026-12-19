"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { useKeyboardFocus } from "../../hooks/use-keyboard-focus";
import { cn } from "../../lib/utils";

/**
 * Supported visual variants for {@link Textarea}.
 */
export type TextareaVariant = "default" | "outline" | "filled" | "ghost";

/**
 * Supported size presets for {@link Textarea}.
 */
export type TextareaSize = "s" | "m" | "l";

/**
 * Supported surface effects for {@link Textarea}.
 */
export type TextareaEffect = "none" | "frost" | "blur";

/**
 * Supported resize behaviors for {@link Textarea}.
 */
export type TextareaResize = "none" | "vertical" | "horizontal" | "both";

/**
 * Class-variance-authority definition for {@link Textarea}.
 */
export const textareaVariants = cva(
  [
    "flex min-h-20 w-full min-w-0 rounded-(--radius-md) border bg-clip-padding text-start text-(--foreground) transition-[color,background-color,border-color,box-shadow] duration-150 outline-none",
    "placeholder:text-(--color-grey-vibrant)",
    "focus:border-(--color-primary-vibrant) data-[keyboard-focus=true]:ring-2 data-[keyboard-focus=true]:ring-[color-mix(in_srgb,var(--color-primary-vibrant)_25%,transparent)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-(--color-negative-vibrant) aria-invalid:ring-2 aria-invalid:ring-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "border-(--border) bg-(--textarea-bg) [--textarea-bg:var(--surface)]",
        outline:
          "border-(--border) bg-(--textarea-bg) [--textarea-bg:transparent]",
        filled:
          "border-transparent bg-(--textarea-bg) [--textarea-bg:var(--accent)]",
        ghost:
          "border-transparent bg-(--textarea-bg) [--textarea-bg:transparent] hover:bg-(--accent)/50",
      },
      size: {
        s: "min-h-16 px-2.5 py-1.5 text-xs",
        m: "min-h-20 px-3 py-2 text-sm",
        l: "min-h-24 px-3.5 py-2.5 text-base",
      },
      effect: {
        none: "",
        frost:
          "border border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--textarea-bg)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
      resize: {
        none: "resize-none",
        vertical: "resize-y",
        horizontal: "resize-x",
        both: "resize",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "m",
      effect: "none",
      resize: "vertical",
    },
  },
);

/**
 * Props accepted by {@link Textarea}.
 */
export type TextareaProps = React.ComponentPropsWithoutRef<"textarea"> &
  VariantProps<typeof textareaVariants> & {
    /** Visual surface variant. Defaults to `"default"`. */
    variant?: TextareaVariant;
    /** Size preset. Defaults to `"m"`. */
    size?: TextareaSize;
    /** Surface glass/blur effect. Defaults to `"none"`. */
    effect?: TextareaEffect;
    /** Resize handle behavior. Defaults to `"vertical"`. */
    resize?: TextareaResize;
    /** Automatically expands height to fit content using CSS `field-sizing-content`. Defaults to `false`. */
    autoResize?: boolean;
    /** Marks the textarea as invalid. */
    invalid?: boolean;
    /** Ref forwarded to the `<textarea>` element. */
    ref?: React.Ref<HTMLTextAreaElement>;
  };

/**
 * Multi-line text input with keyboard-only outer focus rings, surface variants, effects, and optional auto-sizing.
 */
export function Textarea({
  className,
  variant = "default",
  size = "m",
  effect = "none",
  resize = "vertical",
  autoResize = false,
  invalid = false,
  ref,
  onFocus,
  onBlur,
  onPointerDown,
  ...props
}: TextareaProps) {
  const { keyboardFocusProps } = useKeyboardFocus();

  return (
    <textarea
      ref={ref}
      data-slot="textarea"
      aria-invalid={invalid || undefined}
      className={cn(
        textareaVariants({
          variant,
          size,
          effect,
          resize: autoResize ? "none" : resize,
        }),
        autoResize && "field-sizing-content",
        className,
      )}
      {...props}
      {...keyboardFocusProps}
      onPointerDown={(event) => {
        keyboardFocusProps.onPointerDown(event);
        onPointerDown?.(event);
      }}
      onFocus={(event) => {
        keyboardFocusProps.onFocus(event);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        keyboardFocusProps.onBlur(event);
        onBlur?.(event);
      }}
    />
  );
}
