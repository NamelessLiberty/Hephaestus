"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CardTitle}.
 */
export type CardTitleProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Primary heading text rendered inside a {@link CardHeader}.
 */
export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-base leading-snug font-semibold text-start font-heading text-(--foreground)",
        className,
      )}
      {...props}
    />
  );
}
