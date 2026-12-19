"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CodeBlockHeader}.
 */
export type CodeBlockHeaderProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Header bar for a {@link CodeBlock}, typically housing {@link CodeBlockTitle} and {@link CodeBlockActions}.
 */
export function CodeBlockHeader({ className, ...props }: CodeBlockHeaderProps) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(
        "min-w-0 gap-2 px-4 py-2.5 flex shrink-0 items-center border-b border-(--border) text-(--color-grey-vibrant)",
        "group-data-[size=s]/code-block:px-3 group-data-[size=s]/code-block:py-2",
        "group-data-[variant=destructive]/code-block:text-(--color-negative-vibrant)",
        className,
      )}
      {...props}
    />
  );
}
