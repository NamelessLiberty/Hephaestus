"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useDialog } from "./dialog-context";

/**
 * Props for {@link DialogDescription}.
 */
export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Supporting description text or nodes. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<p>` element. */
  ref?: React.Ref<HTMLParagraphElement>;
}

/**
 * Accessible description paragraph for {@link DialogContent}, automatically wired to `aria-describedby`.
 *
 * @example
 * ```tsx
 * <DialogDescription>Changes will apply to all active sessions.</DialogDescription>
 * ```
 */
export function DialogDescription({
  className,
  children,
  ref,
  ...props
}: DialogDescriptionProps) {
  const { descriptionId } = useDialog();

  return (
    <p
      ref={ref}
      id={descriptionId}
      data-slot="dialog-description"
      className={cn(
        "text-sm leading-relaxed text-start text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
