"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link CardAction}.
 */
export type CardActionProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Trailing action slot aligned to the top-end corner of a {@link CardHeader}.
 */
export function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}
