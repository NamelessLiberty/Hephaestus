"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported semantic HTML elements rendered by {@link Text}.
 */
export type TextElement =
  | "p"
  | "span"
  | "div"
  | "label"
  | "strong"
  | "em"
  | "small"
  | "code"
  | "blockquote";

/**
 * Supported color variants for {@link Text}.
 */
export type TextVariant =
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
 * Supported font sizes for {@link Text}.
 */
export type TextSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Supported font weights for {@link Text}.
 */
export type TextWeight = "normal" | "medium" | "semibold" | "bold";

/**
 * Supported logical text alignments for {@link Text}.
 */
export type TextAlign = "start" | "center" | "end";

/**
 * Class-variance-authority definition for {@link Text}.
 */
export const textVariants = cva("leading-relaxed transition-colors", {
  variants: {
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
    size: {
      xs: "text-xs",
      s: "text-sm",
      m: "text-base",
      l: "text-lg",
      xl: "text-xl",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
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
    variant: "default",
    size: "s",
    weight: "normal",
    align: "start",
    truncate: false,
  },
});

/**
 * Props accepted by {@link Text}.
 */
export type TextProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof textVariants> & {
    /** Semantic HTML tag to render. Defaults to `"p"`. */
    as?: TextElement;
    /** Color tone. Defaults to `"default"` (`text-(--foreground)`). */
    variant?: TextVariant;
    /** Font size preset. Defaults to `"s"`. */
    size?: TextSize;
    /** Font weight preset. Defaults to `"normal"`. */
    weight?: TextWeight;
    /** Logical horizontal alignment. Defaults to `"start"`. */
    align?: TextAlign;
    /** Truncates overflowing single-line text with an ellipsis. Defaults to `false`. */
    truncate?: boolean;
  };

/**
 * Theme-aware typography primitive ensuring consistent contrast across `dark`, `light`, and `amoled` themes.
 */
export function Text({
  as = "p",
  variant = "default",
  size = "s",
  weight = "normal",
  align = "start",
  truncate = false,
  className,
  ...props
}: TextProps) {
  const Component = as;

  return (
    <Component
      data-slot="text"
      data-variant={variant}
      className={cn(
        textVariants({ variant, size, weight, align, truncate }),
        as === "code" &&
          "px-1.5 py-0.5 rounded-(--radius-sm) bg-(--accent) font-mono text-[0.9em]",
        as === "blockquote" &&
          "ps-4 border-s-2 border-(--border) text-(--foreground)/80 italic",
        className,
      )}
      {...props}
    />
  );
}
