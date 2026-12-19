"use client";

import * as React from "react";
import { IconChevronRight } from "../../icons";

import { cn } from "../../lib/utils";
import { PaginationLink } from "./pagination-link";
import type { PaginationLinkProps } from "./pagination-link";

/**
 * Props accepted by {@link PaginationNext}.
 */
export type PaginationNextProps = PaginationLinkProps & {
  /** Visible button label on wider viewports. Defaults to `"Next"`. */
  text?: string;
};

/**
 * Next-page button inside {@link PaginationContent}.
 */
export function PaginationNext({
  className,
  text = "Next",
  iconOnly = false,
  ...props
}: PaginationNextProps) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      iconOnly={iconOnly}
      endIcon={
        iconOnly ? undefined : <IconChevronRight className="rtl:rotate-180" />
      }
      className={cn(!iconOnly && "pe-2.5", className)}
      {...props}
    >
      {iconOnly ? (
        <IconChevronRight className="rtl:rotate-180" />
      ) : (
        <span className="sm:inline hidden">{text}</span>
      )}
    </PaginationLink>
  );
}
