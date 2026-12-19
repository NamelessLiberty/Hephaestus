"use client";

import * as React from "react";
import { IconLoader2 } from "../../icons";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported sizes for {@link Spinner}.
 */
export type SpinnerSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Supported color variants for {@link Spinner}.
 */
export type SpinnerVariant = "current" | "primary" | "secondary" | "dim";

/**
 * Class-variance-authority definition for {@link Spinner}.
 */
export const spinnerVariants = cva("animate-spin inline-block shrink-0", {
  variants: {
    size: {
      xs: "size-3",
      s: "size-4",
      m: "size-5",
      l: "size-6",
      xl: "size-8",
    },
    variant: {
      current: "text-current",
      primary: "text-(--color-primary-vibrant)",
      secondary: "text-(--color-secondary-vibrant)",
      dim: "text-(--color-grey-vibrant)",
    },
  },
  defaultVariants: {
    size: "m",
    variant: "current",
  },
});

/**
 * Props accepted by {@link Spinner}.
 */
export interface SpinnerProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof IconLoader2>, "size">,
    VariantProps<typeof spinnerVariants> {
  /** Icon dimensions. Defaults to `"m"`. */
  size?: SpinnerSize;
  /** Color token. Defaults to `"current"`. */
  variant?: SpinnerVariant;
}

/**
 * Accessible spinning loader indicator powered by `@tabler/icons-react`.
 */
export function Spinner({
  className,
  size = "m",
  variant = "current",
  "aria-label": ariaLabel = "Loading",
  ...props
}: SpinnerProps) {
  return (
    <IconLoader2
      data-slot="spinner"
      role="status"
      aria-label={ariaLabel}
      className={cn(spinnerVariants({ size, variant }), className)}
      {...props}
    />
  );
}
