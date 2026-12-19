"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useSheet } from "./sheet-context";

/**
 * Props accepted by {@link SheetTitle}.
 */
export type SheetTitleProps = React.ComponentPropsWithoutRef<"h2">;

/**
 * Accessible dialog heading wired to `aria-labelledby` on {@link SheetContent}.
 */
export function SheetTitle({ className, id, ...props }: SheetTitleProps) {
  const { titleId } = useSheet();

  return (
    <h2
      id={id ?? titleId}
      data-slot="sheet-title"
      className={cn(
        "text-base font-semibold font-heading text-(--foreground)",
        className,
      )}
      {...props}
    />
  );
}
