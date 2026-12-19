"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported layout orientations for {@link Field}.
 */
export type FieldOrientation = "vertical" | "horizontal" | "responsive";

/**
 * Class-variance-authority definition for {@link Field}.
 */
export const fieldVariants = cva(
  "group/field gap-2.5 flex w-full data-[invalid=true]:text-(--color-negative-vibrant)",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal:
          "has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio],[role=switch]]:mt-0.5 flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto",
        responsive:
          "@md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio],[role=switch]]:mt-0.5 flex-col *:w-full [&>.sr-only]:w-auto",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

/**
 * Props accepted by {@link Field}.
 */
export type FieldProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof fieldVariants> & {
    /** Layout orientation of label, control, description, and error. Defaults to `"vertical"`. */
    orientation?: FieldOrientation;
    /** Marks the field group as invalid. */
    invalid?: boolean;
    /** Marks the field group as disabled. */
    disabled?: boolean;
  };

/**
 * Core layout wrapper combining a form control with its label, helper description, and validation error.
 */
export function Field({
  className,
  orientation = "vertical",
  invalid = false,
  disabled = false,
  ...props
}: FieldProps) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={invalid ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  );
}
