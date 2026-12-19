"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props for {@link AlertBody}.
 */
export interface AlertBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Body content as plain text or custom React components. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Body content slot for {@link Alert}, accepting either plain text or arbitrary React components.
 *
 * @example
 * ```tsx
 * <AlertBody>Restart the service to apply your changes.</AlertBody>
 * ```
 */
export function AlertBody({
  className,
  children,
  ref,
  ...props
}: AlertBodyProps) {
  return (
    <div
      ref={ref}
      data-slot="alert-body"
      className={cn(
        "text-xs leading-relaxed text-start text-current/90",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
