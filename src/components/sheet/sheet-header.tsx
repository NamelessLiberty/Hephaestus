"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SheetHeader}.
 */
export type SheetHeaderProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Header container inside {@link SheetContent} housing {@link SheetTitle} and {@link SheetDescription}.
 */
export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("gap-1.5 p-6 flex flex-col text-start", className)}
      {...props}
    />
  );
}
