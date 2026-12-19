"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SelectGroup}.
 */
export type SelectGroupProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Semantic group of related {@link SelectItem} options.
 */
export function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <div
      role="group"
      data-slot="select-group"
      className={cn("py-0.5", className)}
      {...props}
    />
  );
}
