"use client";

import * as React from "react";
import { IconMinus } from "../../icons";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link InputCodeSeparator}.
 */
export type InputCodeSeparatorProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Visual separator placed between {@link InputCodeGroup} segments.
 */
export function InputCodeSeparator({
  className,
  children,
  ...props
}: InputCodeSeparatorProps) {
  return (
    <div
      role="separator"
      data-slot="input-code-separator"
      className={cn(
        "[&_svg:not([class*='size-'])]:size-4 flex items-center justify-center text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    >
      {children ?? <IconMinus />}
    </div>
  );
}
