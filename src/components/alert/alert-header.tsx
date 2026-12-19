"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props for {@link AlertHeader}.
 */
export interface AlertHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Header content as plain text or custom React components. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Header slot for {@link Alert}, accepting either plain text or arbitrary React components.
 *
 * @example
 * ```tsx
 * <AlertHeader>Update available</AlertHeader>
 * ```
 */
export function AlertHeader({
  className,
  children,
  ref,
  ...props
}: AlertHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="alert-header"
      className={cn(
        "gap-1.5 leading-snug font-semibold flex flex-wrap items-center text-start font-heading text-[13px] text-current",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
