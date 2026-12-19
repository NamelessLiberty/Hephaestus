"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported visual variants for {@link Toggle}.
 */
export type ToggleVariant =
  "default" | "outline" | "primary" | "secondary" | "dim" | "ghost";

/**
 * Supported sizes for {@link Toggle}.
 */
export type ToggleSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Supported surface effects for {@link Toggle}.
 */
export type ToggleEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link Toggle}.
 */
export const toggleVariants = cva(
  [
    "group/toggle relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--radius-md) border border-transparent",
    "bg-clip-padding font-medium whitespace-nowrap select-none transition-all duration-150",
    "focus-visible:outline-none focus-visible:shadow-(--focus-ring)",
    "active:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:border-(--color-negative-vibrant) aria-invalid:ring-2 aria-invalid:ring-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-(--toggle-bg) text-(--color-grey-vibrant) [--toggle-bg:transparent] hover:bg-(--accent) hover:text-(--foreground) data-[state=on]:bg-(--accent) data-[state=on]:text-(--foreground)",
        outline:
          "border-(--border) bg-(--toggle-bg) text-(--color-grey-vibrant) [--toggle-bg:transparent] hover:bg-(--accent) hover:text-(--foreground) data-[state=on]:border-(--color-primary-vibrant) data-[state=on]:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_14%,transparent)] data-[state=on]:text-(--foreground)",
        primary:
          "data-[state=on]:text-white bg-(--toggle-bg) text-(--color-grey-vibrant) [--toggle-bg:transparent] hover:bg-(--accent) hover:text-(--foreground) data-[state=on]:bg-(--toggle-bg) data-[state=on]:[--toggle-bg:var(--color-primary-vibrant)]",
        secondary:
          "bg-(--toggle-bg) text-(--color-grey-vibrant) [--toggle-bg:transparent] hover:bg-(--accent) hover:text-(--foreground) data-[state=on]:bg-(--toggle-bg) data-[state=on]:text-[#09090b] data-[state=on]:[--toggle-bg:var(--color-secondary-vibrant)]",
        dim: "bg-(--toggle-bg) text-(--color-grey-vibrant) [--toggle-bg:transparent] hover:bg-(--accent) hover:text-(--foreground) data-[state=on]:bg-(--toggle-bg) data-[state=on]:text-(--foreground) data-[state=on]:[--toggle-bg:var(--color-dim-vibrant)]",
        ghost:
          "bg-(--toggle-bg) text-(--color-grey-vibrant) [--toggle-bg:transparent] hover:bg-(--accent)/70 hover:text-(--foreground) data-[state=on]:bg-(--accent) data-[state=on]:text-(--foreground)",
      },
      size: {
        xs: "h-6 min-w-6 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        s: "h-7 min-w-7 gap-1.5 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        m: "h-8 min-w-8 gap-1.5 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
        l: "h-10 min-w-10 gap-2 px-3.5 text-sm [&_svg:not([class*='size-'])]:size-4",
        xl: "h-12 min-w-12 gap-2.5 px-4 text-base [&_svg:not([class*='size-'])]:size-5",
      },
      effect: {
        none: "",
        frost:
          "border border-(--frost-border) bg-(--frost-bg)! text-(--foreground)! shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))] data-[state=on]:bg-(--frost-bg)! data-[state=on]:text-(--foreground)!",
        blur: "bg-[color-mix(in_srgb,var(--toggle-bg)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
    },
    compoundVariants: [
      { iconOnly: true, size: "xs", className: "size-6" },
      { iconOnly: true, size: "s", className: "size-7" },
      { iconOnly: true, size: "m", className: "size-8" },
      { iconOnly: true, size: "l", className: "size-10" },
      { iconOnly: true, size: "xl", className: "size-12" },
    ],
    defaultVariants: {
      variant: "default",
      size: "m",
      effect: "none",
      iconOnly: false,
    },
  },
);

/**
 * Props accepted by {@link Toggle}.
 */
export interface ToggleProps
  extends
    React.ComponentPropsWithoutRef<"button">,
    VariantProps<typeof toggleVariants> {
  /** Controlled pressed state. */
  pressed?: boolean;
  /** Initial uncontrolled pressed state. Defaults to `false`. */
  defaultPressed?: boolean;
  /** Callback invoked when the pressed state changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Visual variant. Defaults to `"default"`. */
  variant?: ToggleVariant;
  /** Button size. Defaults to `"m"`. */
  size?: ToggleSize;
  /** Surface effect. Defaults to `"none"`. */
  effect?: ToggleEffect;
  /** Renders as a square icon-only toggle button. */
  iconOnly?: boolean;
}

/**
 * Two-state pressable toggle button with controlled and uncontrolled modes.
 */
export function Toggle({
  className,
  variant = "default",
  size = "m",
  effect = "none",
  iconOnly = false,
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  ...props
}: ToggleProps) {
  const isControlled = pressed !== undefined;
  const [internalPressed, setInternalPressed] = React.useState(defaultPressed);
  const isPressed = isControlled ? pressed : internalPressed;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) {
      return;
    }
    const next = !isPressed;
    if (!isControlled) {
      setInternalPressed(next);
    }
    onPressedChange?.(next);
  };

  return (
    <button
      type="button"
      data-slot="toggle"
      aria-pressed={isPressed}
      data-state={isPressed ? "on" : "off"}
      onClick={handleClick}
      className={cn(
        toggleVariants({ variant, size, effect, iconOnly }),
        className,
      )}
      {...props}
    />
  );
}
