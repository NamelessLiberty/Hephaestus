"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useSheet } from "./sheet-context";

/**
 * Props accepted by {@link SheetDescription}.
 */
export type SheetDescriptionProps = React.ComponentPropsWithoutRef<"p">;

/**
 * Accessible description paragraph wired to `aria-describedby` on {@link SheetContent}.
 */
export function SheetDescription({
  className,
  id,
  ...props
}: SheetDescriptionProps) {
  const { descriptionId } = useSheet();

  return (
    <p
      id={id ?? descriptionId}
      data-slot="sheet-description"
      className={cn("text-sm text-(--color-grey-vibrant)", className)}
      {...props}
    />
  );
}
