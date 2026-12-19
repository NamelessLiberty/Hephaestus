"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link DropdownShortcut}.
 */
export type DropdownShortcutProps = React.ComponentPropsWithoutRef<"span">;

/**
 * Keyboard shortcut hint aligned to the inline end of a {@link DropdownItem}.
 */
export function DropdownShortcut({
  className,
  ...props
}: DropdownShortcutProps) {
  return (
    <span
      data-slot="dropdown-shortcut"
      className={cn(
        "tracking-widest ms-auto font-mono text-[11px] text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}
