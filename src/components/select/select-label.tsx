"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SelectLabel}.
 */
export type SelectLabelProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Non-interactive section label rendered inside {@link SelectGroup} or {@link SelectContent}.
 */
export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <div
      data-slot="select-label"
      className={cn(
        "px-2 py-1 text-xs font-medium text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}
