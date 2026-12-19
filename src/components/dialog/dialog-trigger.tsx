"use client";

import * as React from "react";

import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useDialog } from "./dialog-context";

/**
 * Props for {@link DialogTrigger}.
 */
export type DialogTriggerProps = ButtonElementProps;

/**
 * Button trigger that opens the enclosing {@link Dialog} on click.
 *
 * @example
 * ```tsx
 * <DialogTrigger variant="outline">Edit profile</DialogTrigger>
 * ```
 */
export function DialogTrigger({ onClick, ...props }: DialogTriggerProps) {
  const { open, setOpen } = useDialog();

  return (
    <Button
      data-slot="dialog-trigger"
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
