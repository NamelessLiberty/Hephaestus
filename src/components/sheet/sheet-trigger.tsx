"use client";

import * as React from "react";

import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useSheet } from "./sheet-context";

/**
 * Props accepted by {@link SheetTrigger}.
 */
export type SheetTriggerProps = ButtonElementProps;

/**
 * Button trigger that opens the enclosing {@link Sheet}.
 */
export function SheetTrigger({ onClick, ...props }: SheetTriggerProps) {
  const { open, setOpen } = useSheet();

  return (
    <Button
      data-slot="sheet-trigger"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(true);
        }
      }}
      {...props}
    />
  );
}
