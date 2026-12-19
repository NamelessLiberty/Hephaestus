"use client";

import * as React from "react";

import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useDialog } from "./dialog-context";

/**
 * Props for {@link DialogCancel}.
 */
export type DialogCancelProps = ButtonElementProps;

/**
 * Secondary dismiss button for {@link DialogFooter}. Defaults to `variant="outline"`
 * and closes the enclosing {@link Dialog} when clicked.
 *
 * @example
 * ```tsx
 * <DialogCancel>Cancel</DialogCancel>
 * ```
 */
export function DialogCancel({
  variant = "outline",
  onClick,
  ...props
}: DialogCancelProps) {
  const { setOpen } = useDialog();

  return (
    <Button
      data-slot="dialog-cancel"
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
