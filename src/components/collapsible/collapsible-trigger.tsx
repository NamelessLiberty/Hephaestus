"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useCollapsible } from "./collapsible-context";

/**
 * Props accepted by {@link CollapsibleTrigger}.
 */
export type CollapsibleTriggerProps = React.ComponentPropsWithoutRef<"button">;

/**
 * Button that toggles the open state of its parent {@link Collapsible}.
 */
export function CollapsibleTrigger({
  className,
  disabled: propDisabled,
  onClick,
  ...props
}: CollapsibleTriggerProps) {
  const {
    open,
    onOpenChange,
    disabled: ctxDisabled,
    contentId,
  } = useCollapsible();
  const isDisabled = propDisabled ?? ctxDisabled;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented && !isDisabled) {
      onOpenChange(!open);
    }
  };

  return (
    <button
      type="button"
      data-slot="collapsible-trigger"
      data-state={open ? "open" : "closed"}
      aria-expanded={open}
      aria-controls={contentId}
      disabled={isDisabled}
      onClick={handleClick}
      className={cn(
        "cursor-pointer outline-none focus-visible:shadow-(--focus-ring) disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
