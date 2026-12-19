"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link SidebarInset}.
 */
export type SidebarInsetProps = React.ComponentPropsWithoutRef<"main">;

/**
 * Main content container paired with {@link Sidebar} inside {@link SidebarProvider}.
 */
export function SidebarInset({ className, ...props }: SidebarInsetProps) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "min-w-0 relative flex flex-1 flex-col overflow-hidden bg-(--background) text-(--foreground)",
        "md:peer-data-[variant=inset]/sidebar:m-2 md:peer-data-[variant=inset]/sidebar:ms-0 md:peer-data-[variant=inset]/sidebar:rounded-(--radius-lg) md:peer-data-[variant=inset]/sidebar:border md:peer-data-[variant=inset]/sidebar:border-(--border)/60",
        "md:peer-data-[position=right]/sidebar:peer-data-[variant=inset]/sidebar:ms-2 md:peer-data-[position=right]/sidebar:peer-data-[variant=inset]/sidebar:me-0",
        className,
      )}
      {...props}
    />
  );
}
