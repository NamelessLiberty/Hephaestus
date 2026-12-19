"use client";

import * as React from "react";

import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useSheet } from "./sheet-context";

/**
 * Props accepted by {@link SheetClose}.
 */
export type SheetCloseProps = ButtonElementProps;

/**
 * Button inside {@link SheetContent} that closes the enclosing {@link Sheet}.
 */
export function SheetClose({
  variant = "outline",
  onClick,
  ...props
}: SheetCloseProps) {
  const { setOpen } = useSheet();

  return (
    <Button
      data-slot="sheet-close"
      variant={variant}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(false);
        }
      }}
      {...props}
    />
  );
}
