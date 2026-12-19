"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CardFooter}.
 */
export type CardFooterProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Footer region of a {@link Card}, typically used for actions or metadata.
 */
export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center px-(--card-spacing) [.border-t]:border-(--border) [.border-t]:pt-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}
