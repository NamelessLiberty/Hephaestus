"use client";

import * as React from "react";
import { IconDots } from "../../icons";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link PaginationEllipsis}.
 */
export type PaginationEllipsisProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Ellipsis indicator representing omitted page numbers in {@link PaginationContent}.
 */
export function PaginationEllipsis({
  className,
  ...props
}: PaginationEllipsisProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={cn(
        "size-8 [&_svg:not([class*='size-'])]:size-4 flex items-center justify-center text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    >
      <IconDots />
      <span className="sr-only">More pages</span>
    </span>
  );
}
