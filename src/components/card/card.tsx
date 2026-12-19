"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported size presets for {@link Card}.
 */
export type CardSize = "s" | "m" | "l";

/**
 * Supported visual variants for {@link Card}.
 */
export type CardVariant = "default" | "outline" | "filled" | "ghost";

/**
 * Supported surface effects for {@link Card}.
 */
export type CardEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link Card}.
 */
export const cardVariants = cva(
  [
    "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-(--radius-md) py-(--card-spacing)",
    "text-sm text-(--foreground) transition-colors duration-150",
    "has-[>img:first-child]:pt-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border border-(--border) bg-(--surface) shadow-(--shadow-sm)",
        outline: "border border-(--border) bg-transparent",
        filled: "border border-transparent bg-(--accent)",
        ghost: "border border-transparent bg-transparent",
      },
      size: {
        s: "[--card-spacing:1rem]",
        m: "[--card-spacing:1.25rem]",
        l: "[--card-spacing:1.5rem]",
      },
      effect: {
        none: "",
        frost:
          "border border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "m",
      effect: "none",
    },
  },
);

/**
 * Props accepted by {@link Card}.
 */
export type CardProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof cardVariants> & {
    /** Visual surface style. Defaults to `"default"`. */
    variant?: CardVariant;
    /** Internal spacing preset. Defaults to `"m"`. */
    size?: CardSize;
    /** Surface glass/blur effect. Defaults to `"none"`. */
    effect?: CardEffect;
  };

/**
 * Container card with configurable surface variant, spacing preset, and glass effect.
 */
export function Card({
  className,
  variant = "default",
  size = "m",
  effect = "none",
  ...props
}: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(cardVariants({ variant, size, effect }), className)}
      {...props}
    />
  );
}
