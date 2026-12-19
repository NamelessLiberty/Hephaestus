import type * as React from "react";

/**
 * Responsive breakpoint keys supported by {@link Grid} and {@link GridItem}.
 */
export type GridBreakpoint = "base" | "sm" | "md" | "lg" | "xl" | "2xl";

/**
 * Supported column counts for fixed or breakpoint-based {@link Grid} layouts.
 */
export type GridColumnCount = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Responsive value map keyed by Tailwind breakpoint.
 */
export type ResponsiveGridValue<T> = Partial<Record<GridBreakpoint, T>>;

/**
 * Column specification for {@link Grid}: either a fixed column count or a
 * per-breakpoint responsive map.
 */
export type GridColumns =
  GridColumnCount | ResponsiveGridValue<GridColumnCount>;

/**
 * Sizing strategy used by {@link Grid}.
 * - `"fixed"`: explicit column count (`columns`) or breakpoint column map
 * - `"auto-fit"`: fluid CSS `repeat(auto-fit, minmax(...))` collapsing empty tracks
 * - `"auto-fill"`: fluid CSS `repeat(auto-fill, minmax(...))` preserving empty tracks
 */
export type GridMode = "fixed" | "auto-fit" | "auto-fill";

/**
 * Spacing tokens for {@link Grid} gaps.
 */
export type GridGap = "none" | "xs" | "s" | "m" | "l" | "xl";

/**
 * Alignment options for {@link Grid} items along the block and inline axes.
 */
export type GridAlign = "start" | "center" | "end" | "stretch";

/**
 * Self-alignment options for individual {@link GridItem} cells.
 */
export type GridSelfAlign = "auto" | "start" | "center" | "end" | "stretch";

/**
 * Auto-placement flow direction for {@link Grid}.
 */
export type GridFlow =
  "row" | "column" | "dense" | "row-dense" | "column-dense";

/**
 * Column span values supported by {@link GridItem}.
 */
export type GridSpan = GridColumnCount | "full";

/**
 * Row span values supported by {@link GridItem}.
 */
export type GridRowSpan = 1 | 2 | 3 | 4 | 5 | 6 | "full";

/**
 * Explicit column start line values supported by {@link GridItem}.
 */
export type GridTrack =
  "auto" | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Semantic container tag rendered by {@link Grid}.
 */
export type GridElement = "div" | "section" | "ul" | "ol" | "nav";

/**
 * Semantic element tag rendered by {@link GridItem}.
 */
export type GridItemElement = "div" | "li" | "article" | "section";

export const DEFAULT_MIN_COLUMN_WIDTH = "16rem";
export const DEFAULT_MAX_COLUMN_WIDTH = "1fr";

export const BREAKPOINT_COLUMN_CLASSES: Record<
  GridBreakpoint,
  Record<GridColumnCount, string>
> = {
  base: {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
    7: "grid-cols-7",
    8: "grid-cols-8",
    9: "grid-cols-9",
    10: "grid-cols-10",
    11: "grid-cols-11",
    12: "grid-cols-12",
  },
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    5: "sm:grid-cols-5",
    6: "sm:grid-cols-6",
    7: "sm:grid-cols-7",
    8: "sm:grid-cols-8",
    9: "sm:grid-cols-9",
    10: "sm:grid-cols-10",
    11: "sm:grid-cols-11",
    12: "sm:grid-cols-12",
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5",
    6: "md:grid-cols-6",
    7: "md:grid-cols-7",
    8: "md:grid-cols-8",
    9: "md:grid-cols-9",
    10: "md:grid-cols-10",
    11: "md:grid-cols-11",
    12: "md:grid-cols-12",
  },
  lg: {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
    7: "lg:grid-cols-7",
    8: "lg:grid-cols-8",
    9: "lg:grid-cols-9",
    10: "lg:grid-cols-10",
    11: "lg:grid-cols-11",
    12: "lg:grid-cols-12",
  },
  xl: {
    1: "xl:grid-cols-1",
    2: "xl:grid-cols-2",
    3: "xl:grid-cols-3",
    4: "xl:grid-cols-4",
    5: "xl:grid-cols-5",
    6: "xl:grid-cols-6",
    7: "xl:grid-cols-7",
    8: "xl:grid-cols-8",
    9: "xl:grid-cols-9",
    10: "xl:grid-cols-10",
    11: "xl:grid-cols-11",
    12: "xl:grid-cols-12",
  },
  "2xl": {
    1: "2xl:grid-cols-1",
    2: "2xl:grid-cols-2",
    3: "2xl:grid-cols-3",
    4: "2xl:grid-cols-4",
    5: "2xl:grid-cols-5",
    6: "2xl:grid-cols-6",
    7: "2xl:grid-cols-7",
    8: "2xl:grid-cols-8",
    9: "2xl:grid-cols-9",
    10: "2xl:grid-cols-10",
    11: "2xl:grid-cols-11",
    12: "2xl:grid-cols-12",
  },
};

export const BREAKPOINT_COL_SPAN_CLASSES: Record<
  GridBreakpoint,
  Record<GridSpan, string>
> = {
  base: {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
    5: "col-span-5",
    6: "col-span-6",
    7: "col-span-7",
    8: "col-span-8",
    9: "col-span-9",
    10: "col-span-10",
    11: "col-span-11",
    12: "col-span-12",
    full: "col-span-full",
  },
  sm: {
    1: "sm:col-span-1",
    2: "sm:col-span-2",
    3: "sm:col-span-3",
    4: "sm:col-span-4",
    5: "sm:col-span-5",
    6: "sm:col-span-6",
    7: "sm:col-span-7",
    8: "sm:col-span-8",
    9: "sm:col-span-9",
    10: "sm:col-span-10",
    11: "sm:col-span-11",
    12: "sm:col-span-12",
    full: "sm:col-span-full",
  },
  md: {
    1: "md:col-span-1",
    2: "md:col-span-2",
    3: "md:col-span-3",
    4: "md:col-span-4",
    5: "md:col-span-5",
    6: "md:col-span-6",
    7: "md:col-span-7",
    8: "md:col-span-8",
    9: "md:col-span-9",
    10: "md:col-span-10",
    11: "md:col-span-11",
    12: "md:col-span-12",
    full: "md:col-span-full",
  },
  lg: {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3",
    4: "lg:col-span-4",
    5: "lg:col-span-5",
    6: "lg:col-span-6",
    7: "lg:col-span-7",
    8: "lg:col-span-8",
    9: "lg:col-span-9",
    10: "lg:col-span-10",
    11: "lg:col-span-11",
    12: "lg:col-span-12",
    full: "lg:col-span-full",
  },
  xl: {
    1: "xl:col-span-1",
    2: "xl:col-span-2",
    3: "xl:col-span-3",
    4: "xl:col-span-4",
    5: "xl:col-span-5",
    6: "xl:col-span-6",
    7: "xl:col-span-7",
    8: "xl:col-span-8",
    9: "xl:col-span-9",
    10: "xl:col-span-10",
    11: "xl:col-span-11",
    12: "xl:col-span-12",
    full: "xl:col-span-full",
  },
  "2xl": {
    1: "2xl:col-span-1",
    2: "2xl:col-span-2",
    3: "2xl:col-span-3",
    4: "2xl:col-span-4",
    5: "2xl:col-span-5",
    6: "2xl:col-span-6",
    7: "2xl:col-span-7",
    8: "2xl:col-span-8",
    9: "2xl:col-span-9",
    10: "2xl:col-span-10",
    11: "2xl:col-span-11",
    12: "2xl:col-span-12",
    full: "2xl:col-span-full",
  },
};

export const BREAKPOINT_ROW_SPAN_CLASSES: Record<
  GridBreakpoint,
  Record<GridRowSpan, string>
> = {
  base: {
    1: "row-span-1",
    2: "row-span-2",
    3: "row-span-3",
    4: "row-span-4",
    5: "row-span-5",
    6: "row-span-6",
    full: "row-span-full",
  },
  sm: {
    1: "sm:row-span-1",
    2: "sm:row-span-2",
    3: "sm:row-span-3",
    4: "sm:row-span-4",
    5: "sm:row-span-5",
    6: "sm:row-span-6",
    full: "sm:row-span-full",
  },
  md: {
    1: "md:row-span-1",
    2: "md:row-span-2",
    3: "md:row-span-3",
    4: "md:row-span-4",
    5: "md:row-span-5",
    6: "md:row-span-6",
    full: "md:row-span-full",
  },
  lg: {
    1: "lg:row-span-1",
    2: "lg:row-span-2",
    3: "lg:row-span-3",
    4: "lg:row-span-4",
    5: "lg:row-span-5",
    6: "lg:row-span-6",
    full: "lg:row-span-full",
  },
  xl: {
    1: "xl:row-span-1",
    2: "xl:row-span-2",
    3: "xl:row-span-3",
    4: "xl:row-span-4",
    5: "xl:row-span-5",
    6: "xl:row-span-6",
    full: "xl:row-span-full",
  },
  "2xl": {
    1: "2xl:row-span-1",
    2: "2xl:row-span-2",
    3: "2xl:row-span-3",
    4: "2xl:row-span-4",
    5: "2xl:row-span-5",
    6: "2xl:row-span-6",
    full: "2xl:row-span-full",
  },
};

export const BREAKPOINT_COL_START_CLASSES: Record<
  GridBreakpoint,
  Record<GridTrack, string>
> = {
  base: {
    auto: "col-start-auto",
    1: "col-start-1",
    2: "col-start-2",
    3: "col-start-3",
    4: "col-start-4",
    5: "col-start-5",
    6: "col-start-6",
    7: "col-start-7",
    8: "col-start-8",
    9: "col-start-9",
    10: "col-start-10",
    11: "col-start-11",
    12: "col-start-12",
  },
  sm: {
    auto: "sm:col-start-auto",
    1: "sm:col-start-1",
    2: "sm:col-start-2",
    3: "sm:col-start-3",
    4: "sm:col-start-4",
    5: "sm:col-start-5",
    6: "sm:col-start-6",
    7: "sm:col-start-7",
    8: "sm:col-start-8",
    9: "sm:col-start-9",
    10: "sm:col-start-10",
    11: "sm:col-start-11",
    12: "sm:col-start-12",
  },
  md: {
    auto: "md:col-start-auto",
    1: "md:col-start-1",
    2: "md:col-start-2",
    3: "md:col-start-3",
    4: "md:col-start-4",
    5: "md:col-start-5",
    6: "md:col-start-6",
    7: "md:col-start-7",
    8: "md:col-start-8",
    9: "md:col-start-9",
    10: "md:col-start-10",
    11: "md:col-start-11",
    12: "md:col-start-12",
  },
  lg: {
    auto: "lg:col-start-auto",
    1: "lg:col-start-1",
    2: "lg:col-start-2",
    3: "lg:col-start-3",
    4: "lg:col-start-4",
    5: "lg:col-start-5",
    6: "lg:col-start-6",
    7: "lg:col-start-7",
    8: "lg:col-start-8",
    9: "lg:col-start-9",
    10: "lg:col-start-10",
    11: "lg:col-start-11",
    12: "lg:col-start-12",
  },
  xl: {
    auto: "xl:col-start-auto",
    1: "xl:col-start-1",
    2: "xl:col-start-2",
    3: "xl:col-start-3",
    4: "xl:col-start-4",
    5: "xl:col-start-5",
    6: "xl:col-start-6",
    7: "xl:col-start-7",
    8: "xl:col-start-8",
    9: "xl:col-start-9",
    10: "xl:col-start-10",
    11: "xl:col-start-11",
    12: "xl:col-start-12",
  },
  "2xl": {
    auto: "2xl:col-start-auto",
    1: "2xl:col-start-1",
    2: "2xl:col-start-2",
    3: "2xl:col-start-3",
    4: "2xl:col-start-4",
    5: "2xl:col-start-5",
    6: "2xl:col-start-6",
    7: "2xl:col-start-7",
    8: "2xl:col-start-8",
    9: "2xl:col-start-9",
    10: "2xl:col-start-10",
    11: "2xl:col-start-11",
    12: "2xl:col-start-12",
  },
};

export function resolveResponsiveClasses<T extends string | number>(
  value: T | ResponsiveGridValue<T> | undefined,
  classMap: Record<GridBreakpoint, Record<T, string>>,
): string[] {
  if (value === undefined) {
    return [];
  }
  if (typeof value === "number" || typeof value === "string") {
    return [classMap.base[value]];
  }
  const classes: string[] = [];
  const breakpoints: GridBreakpoint[] = ["base", "sm", "md", "lg", "xl", "2xl"];
  for (const bp of breakpoints) {
    const bpValue = value[bp];
    if (bpValue !== undefined) {
      classes.push(classMap[bp][bpValue]);
    }
  }
  return classes;
}

export type GridRef<E extends GridElement = "div"> = React.Ref<
  HTMLElementTagNameMap[E]
>;
