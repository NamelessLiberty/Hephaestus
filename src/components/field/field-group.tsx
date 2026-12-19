"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link FieldGroup}.
 */
export type FieldGroupProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Container query wrapper for stacking multiple {@link Field} rows with consistent spacing.
 */
export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group gap-6 @container/field-group flex w-full flex-col",
        "data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className,
      )}
      {...props}
    />
  );
}
