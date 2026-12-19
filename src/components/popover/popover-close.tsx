"use client";

import * as React from "react";

import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { usePopover } from "./popover-context";

/**
 * Props accepted by {@link PopoverClose}.
 */
export type PopoverCloseProps = ButtonElementProps;

/**
 * Button inside {@link PopoverContent} that closes the enclosing {@link Popover}.
 */
export function PopoverClose({
  variant = "outline",
  size = "xs",
  onClick,
  ...props
}: PopoverCloseProps) {
  const { setOpen } = usePopover();

  return (
    <Button
      data-slot="popover-close"
      variant={variant}
      size={size}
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
