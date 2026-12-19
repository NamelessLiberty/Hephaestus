"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported animation styles for {@link Skeleton}.
 */
export type SkeletonAnimation = "pulse" | "shimmer" | "static";

/**
 * Class-variance-authority definition for {@link Skeleton}.
 */
export const skeletonVariants = cva(
  "block rounded-(--radius-md) bg-(--accent)",
  {
    variants: {
      animation: {
        pulse: "animate-pulse",
        shimmer: "skeleton-shimmer",
        static: "",
      },
    },
    defaultVariants: {
      animation: "pulse",
    },
  },
);

/**
 * Props accepted by {@link Skeleton}.
 */
export interface SkeletonProps
  extends
    React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof skeletonVariants> {
  /** Animation mode. Defaults to `"pulse"`. */
  animation?: SkeletonAnimation;
}

/**
 * Placeholder loading block used to preview content shapes while data is fetching.
 */
export function Skeleton({
  className,
  animation = "pulse",
  ...props
}: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(skeletonVariants({ animation }), className)}
      {...props}
    />
  );
}
