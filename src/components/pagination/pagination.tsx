"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link Pagination}.
 */
export type PaginationProps = React.ComponentPropsWithoutRef<"nav">;

/**
 * Semantic navigation landmark wrapping {@link PaginationContent}.
 */
export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}
