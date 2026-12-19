"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported size presets for {@link Label}.
 */
export type LabelSize = "s" | "m" | "l";

/**
 * Class-variance-authority definition for {@link Label}.
 */
export const labelVariants = cva(
  [
    "inline-flex w-fit items-center gap-1.5 font-medium leading-none text-start text-(--foreground) select-none",
    "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
    "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      size: {
        s: "text-xs",
        m: "text-sm",
        l: "text-base",
      },
      required: {
        true: "after:ms-0.5 after:text-(--color-negative-vibrant) after:content-['*']",
        false: "",
      },
    },
    defaultVariants: {
      size: "m",
      required: false,
    },
  },
);

/**
 * Props accepted by {@link Label}.
 */
export type LabelProps = React.ComponentPropsWithoutRef<"label"> &
  VariantProps<typeof labelVariants> & {
    /** Typography size preset. Defaults to `"m"`. */
    size?: LabelSize;
    /** Appends a semantic required asterisk (`*`). Defaults to `false`. */
    required?: boolean;
  };

/**
 * Accessible form `<label>` with size presets, disabled peer awareness, and optional required indicator.
 */
export function Label({
  className,
  size = "m",
  required = false,
  ...props
}: LabelProps) {
  return (
    <label
      data-slot="label"
      data-required={required ? "true" : undefined}
      className={cn(labelVariants({ size, required }), className)}
      {...props}
    />
  );
}
