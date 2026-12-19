"use client";

import * as React from "react";
import { IconChevronLeft } from "../../icons";

import { cn } from "../../lib/utils";
import { PaginationLink } from "./pagination-link";
import type { PaginationLinkProps } from "./pagination-link";

/**
 * Props accepted by {@link PaginationPrevious}.
 */
export type PaginationPreviousProps = PaginationLinkProps & {
  /** Visible button label on wider viewports. Defaults to `"Previous"`. */
  text?: string;
};

/**
 * Previous-page button inside {@link PaginationContent}.
 */
export function PaginationPrevious({
  className,
  text = "Previous",
  iconOnly = false,
  ...props
}: PaginationPreviousProps) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      iconOnly={iconOnly}
      startIcon={
        iconOnly ? undefined : <IconChevronLeft className="rtl:rotate-180" />
      }
      className={cn(!iconOnly && "ps-2.5", className)}
      {...props}
    >
      {iconOnly ? (
        <IconChevronLeft className="rtl:rotate-180" />
      ) : (
        <span className="sm:inline hidden">{text}</span>
      )}
    </PaginationLink>
  );
}
