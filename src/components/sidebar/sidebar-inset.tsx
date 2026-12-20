"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Props accepted by {@link SidebarInset}.
 */
export type SidebarInsetProps = React.ComponentPropsWithoutRef<"main">

/**
 * Main content container paired with {@link Sidebar} inside {@link SidebarProvider}.
 */
export function SidebarInset({ className, ...props }: SidebarInsetProps) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "min-h-0 min-w-0 relative flex flex-1 flex-col overflow-y-auto bg-(--background) text-(--foreground)",
        "md:peer-data-[variant=inset]/sidebar:m-2 md:peer-data-[variant=inset]/sidebar:ms-0 md:peer-data-[variant=inset]/sidebar:rounded-2xl md:peer-data-[variant=inset]/sidebar:border md:peer-data-[variant=inset]/sidebar:border-(--border) md:peer-data-[variant=inset]/sidebar:shadow-sm",
        "md:peer-data-[position=right]/sidebar:peer-data-[variant=inset]/sidebar:ms-2 md:peer-data-[position=right]/sidebar:peer-data-[variant=inset]/sidebar:me-0",
        "md:peer-data-[position=top]/sidebar:peer-data-[variant=inset]/sidebar:m-2 md:peer-data-[position=top]/sidebar:peer-data-[variant=inset]/sidebar:mt-0 md:peer-data-[position=top]/sidebar:peer-data-[variant=inset]/sidebar:rounded-t-none md:peer-data-[position=top]/sidebar:peer-data-[variant=inset]/sidebar:rounded-b-2xl md:peer-data-[position=top]/sidebar:peer-data-[variant=inset]/sidebar:border-t-0",
        "md:peer-data-[position=bottom]/sidebar:peer-data-[variant=inset]/sidebar:m-2 md:peer-data-[position=bottom]/sidebar:peer-data-[variant=inset]/sidebar:mb-0 md:peer-data-[position=bottom]/sidebar:peer-data-[variant=inset]/sidebar:rounded-b-none md:peer-data-[position=bottom]/sidebar:peer-data-[variant=inset]/sidebar:rounded-t-2xl md:peer-data-[position=bottom]/sidebar:peer-data-[variant=inset]/sidebar:border-b-0",
        className
      )}
      {...props}
    />
  )
}
