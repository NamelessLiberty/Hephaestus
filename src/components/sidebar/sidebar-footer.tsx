"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SidebarFooter}.
 */
export type SidebarFooterProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Sticky bottom footer slot inside {@link Sidebar}.
 */
export function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "gap-2 p-2.5 mt-auto flex shrink-0 flex-col border-t border-(--border)",
        className,
      )}
      {...props}
    />
  );
}
