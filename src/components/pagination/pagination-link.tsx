"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonProps } from "../button/button";

/**
 * Props accepted by {@link PaginationLink}.
 */
export type PaginationLinkProps = Omit<ButtonProps, "variant"> & {
  /** Marks the link as the active/current page. */
  isActive?: boolean;
};

/**
 * Interactive page number button or anchor inside {@link PaginationItem}.
 */
export function PaginationLink({
  className,
  isActive = false,
  size = "m",
  iconOnly = true,
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      variant={isActive ? "outline" : "ghost"}
      size={size}
      iconOnly={iconOnly}
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive ? "true" : undefined}
      className={cn(
        isActive && "border-(--color-primary-vibrant) text-(--foreground)",
        className,
      )}
      {...(props as ButtonProps)}
    />
  );
}
