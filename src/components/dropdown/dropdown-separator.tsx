"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link DropdownSeparator}.
 */
export type DropdownSeparatorProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Horizontal divider placed between {@link DropdownGroup}s or items.
 */
export function DropdownSeparator({
  className,
  ...props
}: DropdownSeparatorProps) {
  return (
    <div
      role="separator"
      data-slot="dropdown-separator"
      className={cn("-mx-1 my-1 h-px bg-(--border)", className)}
      {...props}
    />
  );
}
