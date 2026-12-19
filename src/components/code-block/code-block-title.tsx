"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CodeBlockTitle}.
 */
export type CodeBlockTitleProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Filename or label displayed inside {@link CodeBlockHeader}.
 */
export function CodeBlockTitle({ className, ...props }: CodeBlockTitleProps) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "min-w-0 gap-1.5 text-xs font-medium flex items-center truncate font-sans text-(--foreground)",
        "group-data-[variant=destructive]/code-block:text-(--color-negative-vibrant)",
        "[&_svg]:size-3.5 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}
