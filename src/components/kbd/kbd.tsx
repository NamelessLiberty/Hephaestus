import * as React from "react";

import { cn } from "../../lib/utils";

export type KbdProps = React.HTMLAttributes<HTMLElement>;

export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "h-5 min-w-5 gap-1 px-1 text-xs font-medium [&_svg:not([class*='size-'])]:size-3 pointer-events-none inline-flex w-fit items-center justify-center rounded-(--radius-sm) border border-(--border) bg-(--accent) font-sans text-(--color-grey-vibrant) select-none",
        className,
      )}
      {...props}
    />
  );
}

export type KbdGroupProps = React.HTMLAttributes<HTMLElement>;

export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("gap-1 inline-flex items-center", className)}
      {...props}
    />
  );
}
