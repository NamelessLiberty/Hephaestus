"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link PopoverDescription}.
 */
export type PopoverDescriptionProps = React.ComponentPropsWithoutRef<"p">;

/**
 * Supporting description text rendered inside {@link PopoverHeader}.
 */
export function PopoverDescription({
  className,
  ...props
}: PopoverDescriptionProps) {
  return (
    <p
      data-slot="popover-description"
      className={cn("text-xs text-(--color-grey-vibrant)", className)}
      {...props}
    />
  );
}
