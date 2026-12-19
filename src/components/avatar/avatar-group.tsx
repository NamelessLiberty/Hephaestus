"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link AvatarGroup}.
 */
export type AvatarGroupProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Overlapping horizontal stack of {@link Avatar}s and an optional {@link AvatarGroupCount}.
 */
export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group -space-x-2 flex items-center rtl:space-x-reverse",
        "*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-(--background)",
        className,
      )}
      {...props}
    />
  );
}
