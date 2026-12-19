"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { renderIconProp } from "../../lib/render-icon-prop";

/**
 * Supported visual variants for {@link Badge}.
 */
export type BadgeVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "dim"
  | "ghost"
  | "destructive"
  | "positive"
  | "warning"
  | "info";

/**
 * Supported sizes for {@link Badge}.
 */
export type BadgeSize = "xs" | "s" | "m" | "l";

/**
 * Supported surface effects for {@link Badge}.
 */
export type BadgeEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link Badge}.
 */
export const badgeVariants = cva(
  [
    "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-(--radius-md) border border-transparent",
    "bg-clip-padding font-medium whitespace-nowrap select-none transition-all duration-150",
    "focus-visible:outline-none focus-visible:shadow-(--focus-ring)",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "text-white bg-(--badge-bg) [--badge-bg:var(--color-primary-vibrant)]",
        secondary:
          "bg-(--badge-bg) text-[#09090b] [--badge-bg:var(--color-secondary-vibrant)]",
        outline:
          "border-(--border) bg-(--badge-bg) text-(--foreground) [--badge-bg:transparent]",
        dim: "bg-(--badge-bg) text-(--foreground) [--badge-bg:var(--color-dim-vibrant)]",
        ghost:
          "bg-(--badge-bg) text-(--color-grey-vibrant) [--badge-bg:transparent] hover:bg-(--accent) hover:text-(--foreground)",
        destructive:
          "bg-(--badge-bg) text-(--color-negative-vibrant) [--badge-bg:color-mix(in_srgb,var(--color-negative-vibrant)_16%,transparent)]",
        positive:
          "bg-(--badge-bg) text-(--color-positive-vibrant) [--badge-bg:color-mix(in_srgb,var(--color-positive-vibrant)_16%,transparent)]",
        warning:
          "bg-(--badge-bg) text-(--color-warning-vibrant) [--badge-bg:color-mix(in_srgb,var(--color-warning-vibrant)_18%,transparent)]",
        info: "bg-(--badge-bg) text-(--color-info-vibrant) [--badge-bg:color-mix(in_srgb,var(--color-info-vibrant)_16%,transparent)]",
      },
      size: {
        xs: "h-4 px-1.5 [&_svg:not([class*='size-'])]:size-2.5 text-[10px]",
        s: "h-5 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        m: "h-6 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        l: "h-7 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
      },
      effect: {
        none: "",
        frost:
          "border border-(--frost-border) bg-(--frost-bg)! text-(--foreground)! shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--badge-bg)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "s",
      effect: "none",
    },
  },
);

/**
 * Props accepted by {@link Badge}.
 */
export interface BadgeProps
  extends
    React.ComponentPropsWithoutRef<"span">,
    VariantProps<typeof badgeVariants> {
  /** Visual variant. Defaults to `"primary"`. */
  variant?: BadgeVariant;
  /** Badge size. Defaults to `"s"`. */
  size?: BadgeSize;
  /** Surface effect. Defaults to `"none"`. */
  effect?: BadgeEffect;
  /** Optional leading icon. */
  startIcon?: React.ReactNode;
  /** Optional trailing icon. */
  endIcon?: React.ReactNode;
}

/**
 * Compact status pill or label badge with semantic variants, sizes, and surface effects.
 */
export function Badge({
  className,
  variant = "primary",
  size = "s",
  effect = "none",
  startIcon,
  endIcon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant, size, effect }), className)}
      {...props}
    >
      {startIcon ? (
        <span
          data-icon="inline-start"
          className="inline-flex shrink-0 items-center"
        >
          {renderIconProp(startIcon, 12)}
        </span>
      ) : null}
      {children}
      {endIcon ? (
        <span
          data-icon="inline-end"
          className="inline-flex shrink-0 items-center"
        >
          {renderIconProp(endIcon, 12)}
        </span>
      ) : null}
    </span>
  );
}
