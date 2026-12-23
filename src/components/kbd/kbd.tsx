import * as React from "react"

import { cn } from "../../lib/utils"

export type KbdProps = React.HTMLAttributes<HTMLElement>

export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "h-5.5 min-w-5.5 gap-1 px-1.5 text-[11px] font-semibold [&_svg:not([class*='size-'])]:size-3 pointer-events-none inline-flex w-fit items-center justify-center rounded-(--radius-xs) border border-border border-b-2 border-b-border-strong bg-surface font-mono text-foreground shadow-(--shadow-sm) select-none",
        className
      )}
      {...props}
    />
  )
}

export type KbdGroupProps = React.HTMLAttributes<HTMLElement>

export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <kbd data-slot="kbd-group" className={cn("gap-1 inline-flex items-center", className)} {...props} />
}
