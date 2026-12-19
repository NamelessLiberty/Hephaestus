"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link DropdownLabel}.
 */
export interface DropdownLabelProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Adds leading inset padding to align with items that reserve icon/check space. */
  inset?: boolean;
}

/**
 * Non-interactive section heading inside {@link DropdownContent}.
 */
export function DropdownLabel({
  className,
  inset = false,
  ...props
}: DropdownLabelProps) {
  return (
    <div
      data-slot="dropdown-label"
      data-inset={inset ? "true" : undefined}
      className={cn(
        "px-2 py-1 text-xs font-medium text-(--color-grey-vibrant)",
        inset && "ps-7",
        className,
      )}
      {...props}
    />
  );
}
