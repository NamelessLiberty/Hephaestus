"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useCollapsible } from "./collapsible-context";

/**
 * Props accepted by {@link CollapsibleContent}.
 */
export type CollapsibleContentProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Keeps the content mounted in the DOM when collapsed for smooth CSS transitions. Defaults to `true`. */
  forceMount?: boolean;
};

/**
 * Expandable panel controlled by {@link Collapsible} with smooth grid-row transition.
 */
export function CollapsibleContent({
  className,
  forceMount = true,
  children,
  ...props
}: CollapsibleContentProps) {
  const { open, contentId } = useCollapsible();

  if (!forceMount && !open) {
    return null;
  }

  return (
    <div
      id={contentId}
      data-slot="collapsible-content"
      data-state={open ? "open" : "closed"}
      aria-hidden={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[grid-template-rows,opacity]",
        open
          ? "grid-rows-[1fr] opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
        className,
      )}
      {...props}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
