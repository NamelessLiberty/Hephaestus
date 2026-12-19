"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Class-variance-authority definition for {@link Stack}.
 */
export const stackVariants = cva("min-w-0 flex", {
  variants: {
    direction: {
      column: "flex-col",
      row: "flex-row",
    },
    gap: {
      none: "gap-0",
      xs: "gap-1.5",
      s: "gap-2.5",
      m: "gap-4",
      l: "gap-6",
      xl: "gap-8",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
      baseline: "items-baseline",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
    },
    wrap: {
      true: "flex-wrap",
      false: "flex-nowrap",
    },
    fullWidth: {
      true: "w-full",
      false: "",
    },
    padding: {
      none: "",
      xs: "p-2",
      s: "p-3",
      m: "p-4",
      l: "p-6",
      xl: "p-8",
      page: "px-4 pt-4 pb-8 sm:px-6 lg:px-8",
    },
  },
  defaultVariants: {
    direction: "column",
    gap: "m",
    align: "stretch",
    justify: "start",
    wrap: false,
    fullWidth: true,
    padding: "none",
  },
});

export type StackDirection = "column" | "row";
export type StackGap = "none" | "xs" | "s" | "m" | "l" | "xl";
export type StackAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type StackJustify = "start" | "center" | "end" | "between" | "around";

/**
 * Props accepted by {@link Stack}.
 */
export interface StackProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof stackVariants> {
  /** Flex axis direction. Defaults to `"column"`. */
  direction?: StackDirection;
  /** Spacing between children. Defaults to `"m"`. */
  gap?: StackGap;
  /** Cross-axis alignment. Defaults to `"stretch"`. */
  align?: StackAlign;
  /** Main-axis distribution. Defaults to `"start"`. */
  justify?: StackJustify;
  /** Whether children wrap onto multiple lines. Defaults to `false`. */
  wrap?: boolean;
  /** Whether the stack stretches to full container width. Defaults to `true`. */
  fullWidth?: boolean;
  /** Inner container padding preset. Defaults to `"none"`. */
  padding?: "none" | "xs" | "s" | "m" | "l" | "xl" | "page";
}

/**
 * Generic flex layout container for vertical stacks, horizontal rows, and wrapping badge/action groups.
 */
export function Stack({
  direction = "column",
  gap = "m",
  align = "stretch",
  justify = "start",
  wrap = false,
  fullWidth = true,
  padding = "none",
  className,
  children,
  ...props
}: StackProps) {
  return (
    <div
      data-slot="stack"
      className={cn(
        stackVariants({
          direction,
          gap,
          align,
          justify,
          wrap,
          fullWidth,
          padding,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
