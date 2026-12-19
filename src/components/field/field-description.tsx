"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link FieldDescription}.
 */
export type FieldDescriptionProps = React.ComponentPropsWithoutRef<"p">;

/**
 * Helper or hint text displayed beneath or alongside a {@link Field} control.
 */
export function FieldDescription({
  className,
  ...props
}: FieldDescriptionProps) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-xs leading-normal font-normal text-start text-(--color-grey-vibrant)",
        "[[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-(--color-primary-vibrant)",
        className,
      )}
      {...props}
    />
  );
}
