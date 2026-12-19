"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SelectSeparator}.
 */
export type SelectSeparatorProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Horizontal divider placed between {@link SelectGroup}s or {@link SelectItem}s.
 */
export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <div
      role="separator"
      data-slot="select-separator"
      className={cn("-mx-1 my-1 h-px bg-(--border)", className)}
      {...props}
    />
  );
}
