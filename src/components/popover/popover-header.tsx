"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link PopoverHeader}.
 */
export type PopoverHeaderProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Header group inside {@link PopoverContent} for pairing {@link PopoverTitle} and {@link PopoverDescription}.
 */
export function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      data-slot="popover-header"
      className={cn("gap-1 text-sm flex flex-col text-start", className)}
      {...props}
    />
  );
}
