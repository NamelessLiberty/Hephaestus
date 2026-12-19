import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

export const markerVariants = cva(
  "gap-1.5 px-2.5 py-0.5 text-xs font-medium inline-flex items-center rounded-full border transition-colors",
  {
    variants: {
      variant: {
        default: "border-(--border) bg-(--surface) text-(--foreground)",
        primary:
          "border-(--color-primary-vibrant)/30 bg-(--color-primary-vibrant)/15 text-(--color-primary-vibrant)",
        positive:
          "border-(--color-positive-vibrant)/30 bg-(--color-positive-vibrant)/15 text-(--color-positive-vibrant)",
        warning:
          "border-(--color-warning-vibrant)/30 bg-(--color-warning-vibrant)/15 text-(--color-warning-vibrant)",
        destructive:
          "border-(--color-negative-vibrant)/30 bg-(--color-negative-vibrant)/15 text-(--color-negative-vibrant)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface MarkerProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof markerVariants> {}

export function Marker({
  className,
  variant = "default",
  ...props
}: MarkerProps) {
  return (
    <span
      data-slot="marker"
      className={cn(markerVariants({ variant, className }))}
      {...props}
    />
  );
}

export type MarkerIconProps = React.HTMLAttributes<HTMLSpanElement>;

export function MarkerIcon({ className, ...props }: MarkerIconProps) {
  return (
    <span
      data-slot="marker-icon"
      className={cn(
        "[&_svg]:size-3.5 inline-flex shrink-0 items-center",
        className,
      )}
      {...props}
    />
  );
}

export type MarkerContentProps = React.HTMLAttributes<HTMLSpanElement>;

export function MarkerContent({ className, ...props }: MarkerContentProps) {
  return (
    <span
      data-slot="marker-content"
      className={cn("truncate", className)}
      {...props}
    />
  );
}
