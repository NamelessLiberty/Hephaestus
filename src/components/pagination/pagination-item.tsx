"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link PaginationItem}.
 */
export type PaginationItemProps = React.ComponentPropsWithoutRef<"li">;

/**
 * List item wrapper for pagination controls inside {@link PaginationContent}.
 */
export function PaginationItem({ className, ...props }: PaginationItemProps) {
  return (
    <li
      data-slot="pagination-item"
      className={cn("inline-flex", className)}
      {...props}
    />
  );
}
