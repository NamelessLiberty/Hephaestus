"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link FieldLabel}.
 */
export type FieldLabelProps = React.ComponentPropsWithoutRef<"label">;

/**
 * Accessible `<label>` for a {@link Field}, supporting both inline text labels and selectable card-style fields.
 */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label gap-2 text-sm font-medium leading-snug flex w-fit cursor-pointer items-center text-start text-(--foreground) select-none",
        "group-data-[disabled=true]/field:cursor-not-allowed group-data-[disabled=true]/field:opacity-50",
        "has-data-checked:border-(--color-primary-vibrant) has-data-checked:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_8%,var(--surface))]",
        "has-data-selected:border-(--color-primary-vibrant) has-data-selected:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_8%,var(--surface))]",
        "*:data-[slot=field]:p-4 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:items-stretch has-[>[data-slot=field]]:rounded-(--radius-lg) has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-(--border) has-[>[data-slot=field]]:bg-(--surface) has-[>[data-slot=field]]:transition-colors has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-(--accent)",
        "has-[>[data-slot=field]]:has-[:focus-visible]:shadow-(--focus-ring)",
        className,
      )}
      {...props}
    />
  );
}
