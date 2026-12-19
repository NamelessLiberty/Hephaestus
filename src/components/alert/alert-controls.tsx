"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useAlert } from "./alert-context";

/**
 * Props for {@link AlertControls}.
 */
export interface AlertControlsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Action buttons or controls rendered beneath the alert content. */
  children?: React.ReactNode;
  /** Ref forwarded to the `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Action controls container for {@link Alert}, positioned beneath {@link AlertHeader}
 * and {@link AlertBody}. Presence of action children automatically keeps the parent
 * alert persistent even when a `duration` prop is set.
 *
 * @example
 * ```tsx
 * <AlertControls>
 *   <Button size="xs" variant="outline">Retry</Button>
 * </AlertControls>
 * ```
 */
export function AlertControls({
  className,
  children,
  ref,
  ...props
}: AlertControlsProps) {
  const alert = useAlert();
  const setHasControls = alert?.setHasControls;
  const hasChildren = Boolean(children);

  React.useEffect(() => {
    if (!setHasControls) return undefined;
    setHasControls(hasChildren);
    return () => setHasControls(false);
  }, [setHasControls, hasChildren]);

  if (!hasChildren) {
    return null;
  }

  return (
    <div
      ref={ref}
      data-slot="alert-controls"
      className={cn(
        "gap-1.5 pt-1.5 flex flex-wrap items-center justify-end",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
