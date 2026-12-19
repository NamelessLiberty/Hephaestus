"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link InputGroupText}.
 */
export type InputGroupTextProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Inline label or icon wrapper rendered inside an {@link InputGroupAddon}.
 */
export function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "gap-1.5 text-sm [&_svg:not([class*='size-'])]:size-4 flex items-center text-(--color-grey-vibrant) [&_svg]:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}
