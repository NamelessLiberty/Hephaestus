"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link FieldTitle}.
 */
export type FieldTitleProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Non-interactive title element used inside {@link FieldContent} when the outer {@link FieldLabel} wraps the control.
 */
export function FieldTitle({ className, ...props }: FieldTitleProps) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "gap-2 text-sm font-medium flex w-fit items-center text-start text-(--foreground)",
        "group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
