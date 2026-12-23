"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { renderIconProp } from "../../lib/render-icon-prop"

const BADGE_ICON_SIZE = 12

/**
 * Supported visual variants for {@link Badge}.
 */
export type BadgeVariant = "primary" | "secondary" | "outline" | "dim" | "ghost" | "destructive" | "positive" | "warning" | "info"

/**
 * Supported sizes for {@link Badge}.
 */
export type BadgeSize = "xs" | "s" | "m" | "l"

/**
 * Supported surface effects for {@link Badge}.
 */
export type BadgeEffect = "none" | "frost"

/**
 * Class-variance-authority definition for {@link Badge}.
 */
export const badgeVariants = cva(
  [
    "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-(--radius-sm) border border-transparent",
    "bg-clip-padding font-semibold tracking-[0.025em] whitespace-nowrap select-none transition-all duration-150",
    "focus-visible:outline-none focus-visible:shadow-(--focus-ring)",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "bg-(--badge-bg) text-primary-foreground [--badge-bg:var(--primary)]",
        secondary: "bg-(--badge-bg) text-secondary-foreground [--badge-bg:var(--secondary)]",
        outline: "border-border-strong bg-(--badge-bg) text-foreground [--badge-bg:transparent]",
        dim: "bg-(--badge-bg) text-foreground [--badge-bg:var(--surface-well)]",
        ghost: "bg-(--badge-bg) text-muted-foreground [--badge-bg:transparent] hover:bg-(--surface-well-hover) hover:text-foreground",
        destructive: "bg-(--badge-bg) text-destructive [--badge-bg:color-mix(in_srgb,var(--destructive)_16%,transparent)]",
        positive: "bg-(--badge-bg) text-positive [--badge-bg:color-mix(in_srgb,var(--positive)_16%,transparent)]",
        warning: "bg-(--badge-bg) text-warning [--badge-bg:color-mix(in_srgb,var(--warning)_18%,transparent)]",
        info: "bg-(--badge-bg) text-info [--badge-bg:color-mix(in_srgb,var(--info)_16%,transparent)]",
      },
      size: {
        xs: "h-4 px-1.5 text-[10px] [&_svg:not([class*='size-'])]:size-2.5",
        s: "h-5 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        m: "h-6 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        l: "h-7 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
      },
      effect: {
        none: "",
        frost: "frost",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "s",
      effect: "none",
    },
  }
)

/**
 * Props accepted by {@link Badge}.
 */
export interface BadgeProps extends React.ComponentPropsWithoutRef<"span">, VariantProps<typeof badgeVariants> {
  /** Visual variant. Defaults to `"primary"`. */
  variant?: BadgeVariant
  /** Badge size. Defaults to `"s"`. */
  size?: BadgeSize
  /** Surface effect. Defaults to `"none"`. */
  effect?: BadgeEffect
  /** Optional leading icon. */
  startIcon?: React.ReactNode
  /** Optional trailing icon. */
  endIcon?: React.ReactNode
}

/**
 * Compact status pill or label badge with semantic variants, sizes, and surface effects.
 */
export function Badge({ className, variant = "primary", size = "s", effect = "none", startIcon, endIcon, children, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" data-variant={variant} className={cn(badgeVariants({ variant, size, effect }), className)} {...props}>
      {startIcon ? (
        <span data-icon="inline-start" className="inline-flex shrink-0 items-center">
          {renderIconProp(startIcon, BADGE_ICON_SIZE)}
        </span>
      ) : null}
      {children}
      {endIcon ? (
        <span data-icon="inline-end" className="inline-flex shrink-0 items-center">
          {renderIconProp(endIcon, BADGE_ICON_SIZE)}
        </span>
      ) : null}
    </span>
  )
}
