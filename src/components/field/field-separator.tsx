"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { Separator } from "../separator/separator";

/**
 * Props accepted by {@link FieldSeparator}.
 */
export type FieldSeparatorProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Optional centered label rendered over the divider line. */
  children?: React.ReactNode;
};

/**
 * Horizontal divider separating sections within a {@link FieldGroup}, with optional centered text.
 */
export function FieldSeparator({
  children,
  className,
  ...props
}: FieldSeparatorProps) {
  return (
    <div
      data-slot="field-separator"
      data-content={children !== undefined ? "true" : undefined}
      className={cn("-my-1 h-5 text-xs relative flex items-center", className)}
      {...props}
    >
      <Separator className="w-full" />
      {children !== undefined && children !== null ? (
        <span
          data-slot="field-separator-content"
          className="px-2 absolute start-1/2 -translate-x-1/2 bg-(--surface) text-(--color-grey-vibrant) rtl:translate-x-1/2"
        >
          {children}
        </span>
      ) : null}
    </div>
  );
}
