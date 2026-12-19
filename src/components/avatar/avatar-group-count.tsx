"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import type { AvatarSize } from "./avatar-context";

const avatarGroupCountVariants = cva(
  "font-medium relative inline-flex shrink-0 items-center justify-center rounded-(--radius-md) border border-(--border) bg-(--surface) font-mono text-(--color-grey-vibrant) ring-2 ring-(--background) select-none",
  {
    variants: {
      size: {
        xs: "size-6 text-[10px]",
        s: "size-8 text-xs",
        m: "size-10 text-xs",
        l: "size-12 text-sm",
        xl: "size-16 text-base",
      },
    },
    defaultVariants: {
      size: "m",
    },
  },
);

/**
 * Props accepted by {@link AvatarGroupCount}.
 */
export interface AvatarGroupCountProps
  extends
    React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof avatarGroupCountVariants> {
  /** Dimensions matching sibling {@link Avatar}s. Defaults to `"m"`. */
  size?: AvatarSize;
}

/**
 * Overflow counter chip rendered at the end of an {@link AvatarGroup} (e.g. `+4`).
 */
export function AvatarGroupCount({
  className,
  size = "m",
  ...props
}: AvatarGroupCountProps) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(avatarGroupCountVariants({ size }), className)}
      {...props}
    />
  );
}
