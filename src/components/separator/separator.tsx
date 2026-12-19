"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Orientation values supported by {@link Separator}.
 */
export type SeparatorOrientation = "horizontal" | "vertical";

/**
 * Line style values supported by {@link Separator}.
 */
export type SeparatorLineStyle = "solid" | "dashed" | "dotted";

/**
 * Stroke thickness tokens supported by {@link Separator}.
 */
export type SeparatorThickness = "thin" | "medium" | "thick";

/**
 * Outer margin spacing tokens supported by {@link Separator}.
 */
export type SeparatorSpacing = "none" | "sm" | "md" | "lg";

/**
 * Alignment options for labeled {@link Separator} dividers.
 */
export type SeparatorLabelPosition = "start" | "center" | "end";

/**
 * Class-variance-authority definition for {@link Separator} line segments.
 */
export const separatorVariants = cva("shrink-0", {
  variants: {
    orientation: {
      horizontal: "w-full",
      vertical: "h-auto self-stretch",
    },
    lineStyle: {
      solid: "separator-solid",
      dashed: "separator-dashed",
      dotted: "separator-dotted",
    },
    thickness: {
      thin: "",
      medium: "",
      thick: "",
    },
  },
  compoundVariants: [
    { orientation: "horizontal", thickness: "thin", className: "h-px" },
    { orientation: "horizontal", thickness: "medium", className: "h-0.5" },
    { orientation: "horizontal", thickness: "thick", className: "h-1" },
    { orientation: "vertical", thickness: "thin", className: "w-px" },
    { orientation: "vertical", thickness: "medium", className: "w-0.5" },
    { orientation: "vertical", thickness: "thick", className: "w-1" },
  ],
  defaultVariants: {
    orientation: "horizontal",
    lineStyle: "solid",
    thickness: "thin",
  },
});

const spacingClasses: Record<
  SeparatorOrientation,
  Record<SeparatorSpacing, string>
> = {
  horizontal: {
    none: "my-0",
    sm: "my-2",
    md: "my-4",
    lg: "my-6",
  },
  vertical: {
    none: "mx-0",
    sm: "mx-2",
    md: "mx-4",
    lg: "mx-6",
  },
};

/**
 * Props for {@link Separator}.
 */
export interface SeparatorProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof separatorVariants> {
  /** Axis of the divider line. Defaults to `"horizontal"`. */
  orientation?: SeparatorOrientation;
  /** Stroke style of the divider line. Defaults to `"solid"`. */
  lineStyle?: SeparatorLineStyle;
  /** Stroke thickness of the divider line. Defaults to `"thin"`. */
  thickness?: SeparatorThickness;
  /** Margin along the perpendicular axis. Defaults to `"none"`. */
  spacing?: SeparatorSpacing;
  /**
   * When `true` (default), renders with `role="none"` for purely visual separation.
   * Set to `false` to expose `role="separator"` and `aria-orientation` to assistive technologies.
   */
  decorative?: boolean;
  /** Alignment of optional `children` label along the divider. Defaults to `"center"`. */
  labelPosition?: SeparatorLabelPosition;
  /** Optional inline label rendered inside the divider (e.g. `"OR"`). */
  children?: React.ReactNode;
  /** Ref forwarded to the root `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Horizontal or vertical divider component supporting solid/dashed/dotted strokes,
 * thickness and spacing tokens, decorative vs semantic ARIA roles, and optional inline labels.
 *
 * @example
 * ```tsx
 * <Separator lineStyle="dashed" spacing="md">
 *   OR
 * </Separator>
 * ```
 */
export function Separator({
  className,
  orientation = "horizontal",
  lineStyle = "solid",
  thickness = "thin",
  spacing = "none",
  decorative = true,
  labelPosition = "center",
  children,
  ref,
  ...props
}: SeparatorProps) {
  const ariaProps = decorative
    ? { role: "none" as const }
    : { role: "separator" as const, "aria-orientation": orientation };

  const spacingClass = spacingClasses[orientation][spacing];

  if (children !== undefined && children !== null && children !== false) {
    const lineClass = separatorVariants({ orientation, lineStyle, thickness });
    const isHorizontal = orientation === "horizontal";

    return (
      <div
        ref={ref}
        data-slot="separator"
        data-orientation={orientation}
        className={cn(
          "gap-3 text-xs font-medium flex items-center text-foreground",
          isHorizontal ? "w-full flex-row" : "h-full flex-col self-stretch",
          spacingClass,
          className,
        )}
        {...ariaProps}
        {...props}
      >
        <span
          aria-hidden="true"
          data-orientation={orientation}
          data-thickness={thickness}
          className={cn(
            lineClass,
            isHorizontal
              ? labelPosition === "start"
                ? "w-4 flex-none"
                : "w-auto flex-1"
              : labelPosition === "start"
                ? "h-4 flex-none"
                : "h-auto flex-1",
          )}
        />
        <span className="shrink-0 select-none">{children}</span>
        <span
          aria-hidden="true"
          data-orientation={orientation}
          data-thickness={thickness}
          className={cn(
            lineClass,
            isHorizontal
              ? labelPosition === "end"
                ? "w-4 flex-none"
                : "w-auto flex-1"
              : labelPosition === "end"
                ? "h-4 flex-none"
                : "h-auto flex-1",
          )}
        />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-slot="separator"
      data-orientation={orientation}
      data-thickness={thickness}
      className={cn(
        separatorVariants({ orientation, lineStyle, thickness }),
        spacingClass,
        className,
      )}
      {...ariaProps}
      {...props}
    />
  );
}
