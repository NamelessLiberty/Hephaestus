"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props for {@link DialogFooter}.
 */
export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Footer controls, typically {@link DialogCancel} and {@link DialogAction}. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Footer action bar for {@link DialogContent}, stacking on mobile and aligning to the end on desktop.
 *
 * @example
 * ```tsx
 * <DialogFooter>
 *   <DialogCancel>Cancel</DialogCancel>
 *   <DialogAction>Save</DialogAction>
 * </DialogFooter>
 * ```
 */
export function DialogFooter({
  className,
  children,
  ref,
  ...props
}: DialogFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="dialog-footer"
      className={cn(
        "gap-2 pt-1 sm:flex-row sm:justify-end flex flex-col-reverse",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
