"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link DropdownGroup}.
 */
export type DropdownGroupProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Semantic group of related {@link DropdownItem}s.
 */
export function DropdownGroup({ className, ...props }: DropdownGroupProps) {
  return (
    <div
      role="group"
      data-slot="dropdown-group"
      className={cn("py-0.5", className)}
      {...props}
    />
  );
}
