"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import {
  BREAKPOINT_COL_SPAN_CLASSES,
  BREAKPOINT_COL_START_CLASSES,
  BREAKPOINT_ROW_SPAN_CLASSES,
  resolveResponsiveClasses,
} from "./grid-types";
import type {
  GridItemElement,
  GridRowSpan,
  GridSelfAlign,
  GridSpan,
  GridTrack,
  ResponsiveGridValue,
} from "./grid-types";

/**
 * Class-variance-authority definition for {@link GridItem}.
 */
export const gridItemVariants = cva("min-w-0", {
  variants: {
    alignSelf: {
      auto: "self-auto",
      start: "self-start",
      center: "self-center",
      end: "self-end",
      stretch: "self-stretch",
    },
    justifySelf: {
      auto: "justify-self-auto",
      start: "justify-self-start",
      center: "justify-self-center",
      end: "justify-self-end",
      stretch: "justify-self-stretch",
    },
  },
  defaultVariants: {
    alignSelf: "auto",
    justifySelf: "auto",
  },
});

/**
 * Props accepted by {@link GridItem}.
 */
export interface GridItemProps
  extends
    React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof gridItemVariants> {
  /** Semantic element rendered for the cell. Defaults to `"div"`. */
  as?: GridItemElement;
  /** Number of columns spanned (`1..12` or `"full"`), or a responsive breakpoint map. */
  colSpan?: GridSpan | ResponsiveGridValue<GridSpan>;
  /** Number of rows spanned (`1..6` or `"full"`), or a responsive breakpoint map. */
  rowSpan?: GridRowSpan | ResponsiveGridValue<GridRowSpan>;
  /** Explicit starting column line (`1..12` or `"auto"`), or a responsive breakpoint map. */
  colStart?: GridTrack | ResponsiveGridValue<GridTrack>;
  /** Block-axis alignment override for this item. */
  alignSelf?: GridSelfAlign;
  /** Inline-axis alignment override for this item. */
  justifySelf?: GridSelfAlign;
  /** Ref forwarded to the grid item element. */
  ref?: React.Ref<HTMLElement>;
}

/**
 * Child placement wrapper for {@link Grid} supporting fixed or breakpoint-responsive
 * column/row spans and self-alignment.
 *
 * @example
 * ```tsx
 * <Grid columns={{ base: 1, md: 3 }}>
 *   <GridItem colSpan={{ base: 1, md: 2 }}>Featured</GridItem>
 *   <GridItem>Sidebar</GridItem>
 * </Grid>
 * ```
 */
export function GridItem({
  as = "div",
  colSpan,
  rowSpan,
  colStart,
  alignSelf = "auto",
  justifySelf = "auto",
  className,
  children,
  ref,
  ...props
}: GridItemProps) {
  const spanClasses = resolveResponsiveClasses(
    colSpan,
    BREAKPOINT_COL_SPAN_CLASSES,
  );
  const rowClasses = resolveResponsiveClasses(
    rowSpan,
    BREAKPOINT_ROW_SPAN_CLASSES,
  );
  const startClasses = resolveResponsiveClasses(
    colStart,
    BREAKPOINT_COL_START_CLASSES,
  );

  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref}
      data-slot="grid-item"
      className={cn(
        gridItemVariants({ alignSelf, justifySelf }),
        spanClasses,
        rowClasses,
        startClasses,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
