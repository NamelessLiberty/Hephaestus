"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported alignment positions for {@link InputGroupAddon}.
 */
export type InputGroupAddonAlign =
  "inline-start" | "inline-end" | "block-start" | "block-end";

/**
 * Class-variance-authority definition for {@link InputGroupAddon}.
 */
export const inputGroupAddonVariants = cva(
  "gap-1.5 text-sm font-medium [&_svg:not([class*='size-'])]:size-4 flex shrink-0 cursor-text items-center justify-center text-(--color-grey-vibrant) select-none",
  {
    variants: {
      align: {
        "inline-start": "ps-2.5 has-[>button]:ps-1 order-first",
        "inline-end": "pe-2.5 has-[>button]:pe-1 order-last",
        "block-start":
          "px-3 py-1.5 order-first w-full justify-start border-b border-(--border)",
        "block-end":
          "px-3 py-1.5 order-last w-full justify-start border-t border-(--border)",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

/**
 * Props accepted by {@link InputGroupAddon}.
 */
export interface InputGroupAddonProps
  extends
    React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof inputGroupAddonVariants> {
  /** Placement of the addon relative to the input control. Defaults to `"inline-start"`. */
  align?: InputGroupAddonAlign;
}

/**
 * Addon slot inside an {@link InputGroup}. Clicking non-interactive areas focuses the group control.
 */
export function InputGroupAddon({
  className,
  align = "inline-start",
  onClick,
  ...props
}: InputGroupAddonProps) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e);
    if ((e.target as HTMLElement).closest("button")) {
      return;
    }
    const control = e.currentTarget.parentElement?.querySelector<HTMLElement>(
      "[data-slot=input-group-control]",
    );
    control?.focus();
  };

  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      onClick={handleClick}
      className={cn(inputGroupAddonVariants({ align }), className)}
      {...props}
    />
  );
}
