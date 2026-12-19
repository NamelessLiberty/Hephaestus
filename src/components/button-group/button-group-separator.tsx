"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useButtonGroup } from "./button-group-context";
import type { ButtonVariant } from "./button-group-context";
import { Separator } from "../separator/separator";
import type { SeparatorProps } from "../separator/separator";

/**
 * Length mode for {@link ButtonGroupSeparator}.
 */
export type ButtonGroupSeparatorLength = "full" | "partial";

const FILLED_CONTAINER_BG: Partial<Record<ButtonVariant, string>> = {
  primary: "bg-(--color-primary-vibrant)",
  secondary: "bg-(--color-secondary-vibrant)",
  dim: "bg-(--color-dim-vibrant)",
  destructive:
    "bg-[color-mix(in_srgb,var(--color-negative-vibrant)_14%,transparent)]",
};

const FILLED_SEPARATOR_COLOR: Partial<Record<ButtonVariant, string>> = {
  primary: "[--separator-color:rgba(255,255,255,0.28)]",
  secondary: "[--separator-color:rgba(9,9,11,0.2)]",
  dim: "[--separator-color:color-mix(in_srgb,var(--foreground)_22%,transparent)]",
  destructive:
    "[--separator-color:color-mix(in_srgb,var(--color-negative-vibrant)_35%,transparent)]",
};

/**
 * Props for {@link ButtonGroupSeparator}.
 */
export interface ButtonGroupSeparatorProps extends SeparatorProps {
  /**
   * Controls whether the divider spans the full inner edge (`"full"`)
   * or is inset so it does not touch the outer borders (`"partial"`).
   * Defaults to `"full"`.
   */
  length?: ButtonGroupSeparatorLength;
  /**
   * Preserves the parent {@link ButtonGroup} solid background behind the separator
   * so partial or subtle dividers never punch a transparent/grey seam.
   * Automatically inferred from `ButtonGroup` `variant` when omitted.
   */
  filled?: boolean;
}

/**
 * Divider element tailored for use inside a {@link ButtonGroup}.
 * Defaults to `"vertical"` orientation for horizontal button groups and supports
 * `"full"` vs `"partial"` (inset) lengths as well as automatic background/border matching.
 *
 * @example
 * ```tsx
 * <ButtonGroup variant="primary">
 *   <Button>Download</Button>
 *   <ButtonGroupSeparator length="partial" />
 *   <Button iconOnly aria-label="More options" />
 * </ButtonGroup>
 * ```
 */
export function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  length = "full",
  filled,
  ...props
}: ButtonGroupSeparatorProps) {
  const group = useButtonGroup();
  const groupVariant = group?.variant;
  const isFilled =
    filled ?? Boolean(groupVariant && FILLED_CONTAINER_BG[groupVariant]);
  const isVertical = orientation === "vertical";
  const isOutline = !isFilled && groupVariant === "outline";

  const containerBg =
    isFilled && groupVariant ? FILLED_CONTAINER_BG[groupVariant] : undefined;
  const separatorColor =
    isFilled && groupVariant ? FILLED_SEPARATOR_COLOR[groupVariant] : undefined;

  const edgeBorderClass = isVertical
    ? cn(
        "border-x-0 border-y",
        isOutline ? "border-(--border)" : "border-transparent",
      )
    : cn(
        "border-x border-y-0",
        isOutline ? "border-(--border)" : "border-transparent",
      );

  return (
    <div
      data-slot="button-group-separator"
      data-orientation={orientation}
      data-length={length}
      className={cn(
        "relative flex shrink-0 items-center justify-center self-stretch bg-clip-padding",
        edgeBorderClass,
        containerBg,
        length === "partial" && (isVertical ? "py-1.5" : "px-1.5"),
      )}
    >
      <Separator
        orientation={orientation}
        className={cn(
          isVertical ? "h-full" : "w-full",
          separatorColor,
          className,
        )}
        {...props}
      />
    </div>
  );
}
