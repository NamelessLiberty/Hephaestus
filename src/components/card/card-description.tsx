"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CardDescription}.
 */
export type CardDescriptionProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Supporting subtitle text rendered inside a {@link CardHeader}.
 */
export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-start text-(--foreground)", className)}
      {...props}
    />
  );
}
