"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported heading levels (`1`–`6`) for {@link Header}.
 */
export type HeaderSize = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Supported semantic HTML heading elements rendered by {@link Header}.
 */
export type HeaderElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

/**
 * Supported color variants for {@link Header}.
 */
export type HeaderVariant =
  | "default"
  | "muted"
  | "dim"
  | "primary"
  | "secondary"
  | "positive"
  | "warning"
  | "destructive"
  | "info";

/**
 * Supported logical text alignments for {@link Header}.
 */
export type HeaderAlign = "start" | "center" | "end";

/**
 * Class-variance-authority definition for {@link Header}.
 */
export const headerVariants = cva("transition-colors", {
  variants: {
    size: {
      1: "text-4xl font-bold tracking-tight",
      2: "text-3xl font-bold tracking-tight",
      3: "text-2xl font-semibold tracking-tight",
      4: "text-xl font-semibold",
      5: "text-lg font-medium",
      6: "text-base font-medium",
    },
    variant: {
      default: "text-(--foreground)",
      muted: "text-(--foreground)/75",
      dim: "text-(--color-grey-vibrant)",
      primary: "text-(--color-primary-vibrant)",
      secondary: "text-(--color-secondary-vibrant)",
      positive: "text-(--color-positive-vibrant)",
      warning: "text-(--color-warning-vibrant)",
      destructive: "text-(--color-negative-vibrant)",
      info: "text-(--color-info-vibrant)",
    },
    align: {
      start: "text-start",
      center: "text-center",
      end: "text-end",
    },
    truncate: {
      true: "truncate",
      false: "",
    },
  },
  defaultVariants: {
    size: 1,
    variant: "default",
    align: "start",
    truncate: false,
  },
});

/**
 * Props accepted by {@link Header}.
 */
export type HeaderProps = React.HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof headerVariants> & {
    /** Heading level (`1`–`6`), controlling both typography scale and default semantic tag (`h1`–`h6`). Defaults to `1`. */
    size?: HeaderSize;
    /** Optional semantic HTML heading tag override. Defaults to `h${size}`. */
    as?: HeaderElement;
    /** Color tone. Defaults to `"default"`. */
    variant?: HeaderVariant;
    /** Logical horizontal alignment. Defaults to `"start"`. */
    align?: HeaderAlign;
    /** Truncates overflowing single-line heading text with an ellipsis. Defaults to `false`. */
    truncate?: boolean;
    /** Ref forwarded to the heading element. */
    ref?: React.Ref<HTMLHeadingElement>;
  };

/**
 * Theme-aware semantic heading primitive (`h1`–`h6`) with consistent typography and color tokens.
 */
export function Header({
  size = 1,
  as,
  variant = "default",
  align = "start",
  truncate = false,
  className,
  ref,
  ...props
}: HeaderProps) {
  const Component: HeaderElement = as ?? (`h${size}` as HeaderElement);

  return (
    <Component
      ref={ref}
      data-slot="header"
      data-size={size}
      data-variant={variant}
      className={cn(
        headerVariants({ size, variant, align, truncate }),
        className,
      )}
      {...props}
    />
  );
}
