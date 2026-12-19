"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SidebarGroup}.
 */
export type SidebarGroupProps = React.ComponentPropsWithoutRef<"section">;

/**
 * Logical section container inside {@link SidebarContent}.
 */
export function SidebarGroup({ className, ...props }: SidebarGroupProps) {
  return (
    <section
      data-slot="sidebar-group"
      className={cn("gap-1 px-2 py-1 flex flex-col", className)}
      {...props}
    />
  );
}

/**
 * Props accepted by {@link SidebarGroupLabel}.
 */
export type SidebarGroupLabelProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Section heading label inside {@link SidebarGroup} (hidden in icon-collapsed mode).
 */
export function SidebarGroupLabel({
  className,
  ...props
}: SidebarGroupLabelProps) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "px-2 py-1 font-semibold tracking-wider flex items-center justify-between text-[11px] text-(--color-grey-vibrant) uppercase select-none",
        "group-data-[collapsible=icon]/sidebar:hidden",
        className,
      )}
      {...props}
    />
  );
}
