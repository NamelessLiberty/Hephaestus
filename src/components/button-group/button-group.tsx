"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { ButtonGroupContext } from "./button-group-context";
import type {
  ButtonEffect,
  ButtonGroupContextValue,
  ButtonSize,
  ButtonVariant,
} from "./button-group-context";

/**
 * Orientation values supported by {@link ButtonGroup}.
 */
export type ButtonGroupOrientation = "horizontal" | "vertical";

/**
 * Class-variance-authority definition for {@link ButtonGroup} layout and attachment styling.
 */
export const buttonGroupVariants = cva(
  "inline-flex items-stretch [&>*]:relative [&>*:focus-visible]:z-20 [&>*:hover]:z-10",
  {
    variants: {
      orientation: {
        horizontal: "flex-row",
        vertical: "flex-col",
      },
      attached: {
        true: "",
        false: "",
      },
      dividers: {
        true: "",
        false: "",
      },
      size: {
        xs: "",
        s: "",
        m: "",
        l: "",
        xl: "",
      },
      fullWidth: {
        true: "w-full [&>[data-slot=button]]:flex-1",
        false: "w-fit",
      },
    },
    compoundVariants: [
      {
        orientation: "horizontal",
        attached: true,
        dividers: false,
        className:
          "[&>[data-slot]:not(:first-child)]:rounded-s-none [&>[data-slot]:not(:first-child)]:border-s-0 [&>[data-slot]:not(:last-child)]:rounded-e-none [&>[data-slot]:not(:last-child)]:border-e-0",
      },
      {
        orientation: "horizontal",
        attached: true,
        dividers: true,
        className:
          "[&>[data-slot]+[data-slot]]:-ms-px [&>[data-slot]:not(:first-child)]:rounded-s-none [&>[data-slot]:not(:last-child)]:rounded-e-none",
      },
      {
        orientation: "vertical",
        attached: true,
        dividers: false,
        className:
          "[&>[data-slot]:not(:first-child)]:rounded-t-none [&>[data-slot]:not(:first-child)]:border-t-0 [&>[data-slot]:not(:last-child)]:rounded-b-none [&>[data-slot]:not(:last-child)]:border-b-0",
      },
      {
        orientation: "vertical",
        attached: true,
        dividers: true,
        className:
          "[&>[data-slot]+[data-slot]]:-mt-px [&>[data-slot]:not(:first-child)]:rounded-t-none [&>[data-slot]:not(:last-child)]:rounded-b-none",
      },
      { attached: false, size: "xs", className: "gap-1" },
      { attached: false, size: "s", className: "gap-1.5" },
      { attached: false, size: "m", className: "gap-2" },
      { attached: false, size: "l", className: "gap-2.5" },
      { attached: false, size: "xl", className: "gap-3" },
    ],
    defaultVariants: {
      orientation: "horizontal",
      attached: true,
      dividers: false,
      size: "m",
      fullWidth: false,
    },
  },
);

/**
 * Props for {@link ButtonGroup}.
 */
export interface ButtonGroupProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof buttonGroupVariants> {
  /** Layout axis of grouped buttons. Defaults to `"horizontal"`. */
  orientation?: ButtonGroupOrientation;
  /** Size token propagated to child {@link Button} components unless overridden. Defaults to `"m"`. */
  size?: ButtonSize;
  /** Optional variant propagated to child {@link Button} components unless overridden. */
  variant?: ButtonVariant;
  /** Optional effect propagated to child {@link Button} components unless overridden. */
  effect?: ButtonEffect;
  /** Disables all child {@link Button} components in the group when `true`. */
  disabled?: boolean;
  /**
   * Joins adjacent child corners when `true` (default),
   * or spaces children apart using a size-matched gap when `false`.
   */
  attached?: boolean;
  /**
   * Keeps 1px borders between adjacent attached items when `true`.
   * Defaults to `false` (outer perimeter border only).
   */
  dividers?: boolean;
  /** Stretches the group to 100% width and distributes child buttons evenly. */
  fullWidth?: boolean;
  /** Ref forwarded to the root `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Groups related {@link Button}, {@link ButtonGroupText}, and {@link ButtonGroupSeparator}
 * elements horizontally or vertically while propagating shared size and styling defaults.
 *
 * @example
 * ```tsx
 * <ButtonGroup orientation="horizontal" size="s" variant="outline">
 *   <Button>Day</Button>
 *   <Button>Week</Button>
 *   <Button>Month</Button>
 * </ButtonGroup>
 * ```
 */
export function ButtonGroup({
  className,
  orientation = "horizontal",
  size = "m",
  variant,
  effect,
  disabled,
  attached = true,
  dividers = false,
  fullWidth = false,
  children,
  ref,
  ...props
}: ButtonGroupProps) {
  const contextValue = React.useMemo<ButtonGroupContextValue>(
    () => ({ size, variant, effect, disabled }),
    [size, variant, effect, disabled],
  );

  return (
    <ButtonGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="group"
        data-slot="button-group"
        data-orientation={orientation}
        data-size={size}
        data-attached={attached}
        data-dividers={dividers}
        className={cn(
          buttonGroupVariants({
            orientation,
            attached,
            dividers,
            size,
            fullWidth,
          }),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}
