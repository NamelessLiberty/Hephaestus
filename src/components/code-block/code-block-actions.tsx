"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CodeBlockActions}.
 */
export type CodeBlockActionsProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Action cluster for {@link CodeBlock}, auto-aligned to the trailing edge of {@link CodeBlockHeader} or floating when placed directly inside {@link CodeBlock}.
 */
export function CodeBlockActions({
  className,
  ...props
}: CodeBlockActionsProps) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "gap-1 ms-auto flex shrink-0 items-center",
        "[[data-slot=code-block]>&]:end-3 [[data-slot=code-block]>&]:top-3 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:z-10",
        "[[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity",
        "[[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100",
        className,
      )}
      {...props}
    />
  );
}
