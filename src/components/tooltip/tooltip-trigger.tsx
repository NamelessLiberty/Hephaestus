"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useTooltip } from "./tooltip-context";

/**
 * Props accepted by {@link TooltipTrigger}.
 */
export type TooltipTriggerProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Interactive hover/focus wrapper that anchors and triggers {@link TooltipContent}.
 */
export function TooltipTrigger({
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  children,
  ...props
}: TooltipTriggerProps) {
  const { open, scheduleOpen, closeImmediate, triggerRef, tooltipId } =
    useTooltip();

  return (
    <span
      ref={triggerRef}
      data-slot="tooltip-trigger"
      aria-describedby={open ? tooltipId : undefined}
      className={cn("inline-flex", className)}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        scheduleOpen();
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        closeImmediate();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        scheduleOpen();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        closeImmediate();
      }}
      {...props}
    >
      {children}
    </span>
  );
}
