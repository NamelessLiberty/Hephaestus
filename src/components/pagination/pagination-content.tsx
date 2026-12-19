"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link PaginationContent}.
 */
export type PaginationContentProps = React.ComponentPropsWithoutRef<"ul">;

/**
 * Flex list container holding {@link PaginationItem} elements.
 */
export function PaginationContent({
  className,
  ...props
}: PaginationContentProps) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("gap-1 flex flex-wrap items-center", className)}
      {...props}
    />
  );
}
