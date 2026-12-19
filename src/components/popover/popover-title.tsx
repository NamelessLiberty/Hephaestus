"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link PopoverTitle}.
 */
export type PopoverTitleProps = React.ComponentPropsWithoutRef<"h3">;

/**
 * Heading title rendered inside {@link PopoverHeader}.
 */
export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <h3
      data-slot="popover-title"
      className={cn(
        "text-base font-semibold leading-snug font-heading text-(--foreground)",
        className,
      )}
      {...props}
    />
  );
}
