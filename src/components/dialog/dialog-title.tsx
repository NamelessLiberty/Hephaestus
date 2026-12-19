"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useDialog } from "./dialog-context";

/**
 * Props for {@link DialogTitle}.
 */
export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Dialog heading content. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<h2>` element. */
  ref?: React.Ref<HTMLHeadingElement>;
}

/**
 * Accessible heading for {@link DialogContent}, automatically wired to `aria-labelledby`.
 *
 * @example
 * ```tsx
 * <DialogTitle>Confirm deployment</DialogTitle>
 * ```
 */
export function DialogTitle({
  className,
  children,
  ref,
  ...props
}: DialogTitleProps) {
  const { titleId } = useDialog();

  return (
    <h2
      ref={ref}
      id={titleId}
      data-slot="dialog-title"
      className={cn(
        "text-lg leading-snug font-semibold text-start font-heading text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </h2>
  );
}
