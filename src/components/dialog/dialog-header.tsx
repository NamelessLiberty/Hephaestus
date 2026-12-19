"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props for {@link DialogHeader}.
 */
export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Header content, typically {@link DialogTitle} and {@link DialogDescription}. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Header layout container for {@link DialogTitle} and {@link DialogDescription}.
 *
 * @example
 * ```tsx
 * <DialogHeader>
 *   <DialogTitle>Delete item</DialogTitle>
 *   <DialogDescription>This action cannot be undone.</DialogDescription>
 * </DialogHeader>
 * ```
 */
export function DialogHeader({
  className,
  children,
  ref,
  ...props
}: DialogHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="dialog-header"
      className={cn("gap-1.5 flex flex-col text-start", className)}
      {...props}
    >
      {children}
    </div>
  );
}
