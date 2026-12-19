"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import {
  BREAKPOINT_COLUMN_CLASSES,
  DEFAULT_MAX_COLUMN_WIDTH,
  DEFAULT_MIN_COLUMN_WIDTH,
  resolveResponsiveClasses,
} from "./grid-types";
import type {
  GridAlign,
  GridColumns,
  GridElement,
  GridFlow,
  GridGap,
  GridMode,
} from "./grid-types";

/**
 * Class-variance-authority definition for {@link Grid}.
 */
export const gridVariants = cva("grid w-full", {
  variants: {
    gap: {
      none: "gap-0",
      xs: "gap-1.5",
      s: "gap-2.5",
      m: "gap-4",
      l: "gap-6",
      xl: "gap-8",
    },
    rowGap: {
      none: "gap-y-0",
      xs: "gap-y-1.5",
      s: "gap-y-2.5",
      m: "gap-y-4",
      l: "gap-y-6",
      xl: "gap-y-8",
    },
    columnGap: {
      none: "gap-x-0",
      xs: "gap-x-1.5",
      s: "gap-x-2.5",
      m: "gap-x-4",
      l: "gap-x-6",
      xl: "gap-x-8",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
    justify: {
      start: "justify-items-start",
      center: "justify-items-center",
      end: "justify-items-end",
      stretch: "justify-items-stretch",
    },
    flow: {
      row: "grid-flow-row",
      column: "grid-flow-col",
      dense: "grid-flow-dense",
      "row-dense": "grid-flow-row-dense",
      "column-dense": "grid-flow-col-dense",
    },
    equalHeight: {
      true: "auto-rows-fr",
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
    gap: "m",
    align: "stretch",
    justify: "stretch",
    flow: "row",
    equalHeight: false,
    padding: "none",
  },
});

/**
 * Props accepted by {@link Grid}.
 */
export interface GridProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof gridVariants> {
  /** Semantic container element rendered by the grid. Defaults to `"div"`. */
  as?: GridElement;
  /**
   * Column sizing strategy.
   * Defaults to `"auto-fit"` when `minColumnWidth` is supplied without `columns`, otherwise `"fixed"`.
   */
  mode?: GridMode;
  /** Fixed column count (`1..12`) or breakpoint-responsive column map (`{ base, sm, md, lg, xl, 2xl }`). */
  columns?: GridColumns;
  /** Minimum track width used when `mode` is `"auto-fit"` or `"auto-fill"`. Defaults to `"16rem"`. */
  minColumnWidth?: string;
  /** Maximum track width used when `mode` is `"auto-fit"` or `"auto-fill"`. Defaults to `"1fr"`. */
  maxColumnWidth?: string;
  /** Uniform gap token between rows and columns. Defaults to `"m"`. */
  gap?: GridGap;
  /** Optional vertical row-gap token overriding `gap`. */
  rowGap?: GridGap;
  /** Optional horizontal column-gap token overriding `gap`. */
  columnGap?: GridGap;
  /** Block-axis item alignment inside each cell. Defaults to `"stretch"`. */
  align?: GridAlign;
  /** Inline-axis item alignment inside each cell. Defaults to `"stretch"`. */
  justify?: GridAlign;
  /** Grid auto-placement flow algorithm. Defaults to `"row"`. */
  flow?: GridFlow;
  /** Forces all implicit rows to share the height of the tallest row. Defaults to `false`. */
  equalHeight?: boolean;
  /** Inner container padding preset. Defaults to `"none"`. */
  padding?: "none" | "xs" | "s" | "m" | "l" | "xl" | "page";
  /** Ref forwarded to the grid container element. */
  ref?: React.Ref<HTMLElement>;
}

function resolveGridMode(
  mode: GridMode | undefined,
  columns: GridColumns | undefined,
  minColumnWidth: string | undefined,
): GridMode {
  if (mode !== undefined) {
    return mode;
  }
  if (minColumnWidth !== undefined && columns === undefined) {
    return "auto-fit";
  }
  return "fixed";
}

/**
 * Responsive CSS Grid layout container supporting both fixed/breakpoint-based
 * column counts and fluid screen-adaptive `auto-fit` / `auto-fill` tracks.
 *
 * @example
 * ```tsx
 * <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="m">
 *   <Card />
 *   <Card />
 * </Grid>
 *
 * <Grid mode="auto-fit" minColumnWidth="14rem" gap="l">
 *   <Card />
 *   <Card />
 * </Grid>
 * ```
 */
export function Grid({
  as = "div",
  mode,
  columns,
  minColumnWidth,
  maxColumnWidth = DEFAULT_MAX_COLUMN_WIDTH,
  gap = "m",
  rowGap,
  columnGap,
  align = "stretch",
  justify = "stretch",
  flow = "row",
  equalHeight = false,
  padding = "none",
  className,
  style,
  children,
  ref,
  ...props
}: GridProps) {
  const resolvedMode = resolveGridMode(mode, columns, minColumnWidth);
  const isFluid = resolvedMode === "auto-fit" || resolvedMode === "auto-fill";

  const columnClasses = isFluid
    ? []
    : resolveResponsiveClasses(columns ?? 1, BREAKPOINT_COLUMN_CLASSES);

  const fluidStyle: React.CSSProperties | undefined = isFluid
    ? {
        gridTemplateColumns: `repeat(${resolvedMode}, minmax(min(100%, ${minColumnWidth ?? DEFAULT_MIN_COLUMN_WIDTH}), ${maxColumnWidth}))`,
      }
    : undefined;

  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref}
      data-slot="grid"
      data-mode={resolvedMode}
      style={{ ...fluidStyle, ...style }}
      className={cn(
        gridVariants({
          gap,
          rowGap,
          columnGap,
          align,
          justify,
          flow,
          equalHeight,
          padding,
        }),
        columnClasses,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
