"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SheetFooter}.
 */
export type SheetFooterProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Footer action bar pinned to the bottom of {@link SheetContent}.
 */
export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "gap-2 p-6 sm:flex-row sm:justify-end mt-auto flex flex-col",
        className,
      )}
      {...props}
    />
  );
}
