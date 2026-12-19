"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { InputGroupContext } from "./input-group-context";
import type { InputGroupEffect, InputGroupSize } from "./input-group-context";

/**
 * Class-variance-authority definition for {@link InputGroup}.
 */
export const inputGroupVariants = cva(
  [
    "group/input-group relative flex w-full min-w-0 items-center rounded-(--radius-md) border border-(--border) bg-(--surface) bg-clip-padding",
    "transition-[color,background-color,border-color,box-shadow] duration-150 outline-none",
    "has-[[data-slot=input-group-control]:focus]:border-(--color-primary-vibrant) has-[[data-slot=input-group-control][data-keyboard-focus=true]]:ring-2 has-[[data-slot=input-group-control][data-keyboard-focus=true]]:ring-[color-mix(in_srgb,var(--color-primary-vibrant)_25%,transparent)]",
    "has-[[data-slot=input-group-control][aria-invalid=true]]:border-(--color-negative-vibrant) has-[[data-slot=input-group-control][aria-invalid=true]]:ring-2 has-[[data-slot=input-group-control][aria-invalid=true]]:ring-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)]",
    "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:items-stretch",
    "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:items-stretch",
    "has-[>textarea]:h-auto",
    "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
    "data-[invalid=true]:border-(--color-negative-vibrant) data-[invalid=true]:ring-2 data-[invalid=true]:ring-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)]",
  ].join(" "),
  {
    variants: {
      size: {
        s: "min-h-7 text-xs",
        m: "min-h-8 text-sm",
        l: "min-h-10 text-sm",
      },
      effect: {
        none: "",
        frost:
          "border-0 bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--surface)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      size: "m",
      effect: "none",
    },
  },
);

/**
 * Props accepted by {@link InputGroup}.
 */
export interface InputGroupProps
  extends
    React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof inputGroupVariants> {
  /** Group size propagated to child controls. Defaults to `"m"`. */
  size?: InputGroupSize;
  /** Surface effect. Defaults to `"none"`. */
  effect?: InputGroupEffect;
  /** Disables the entire input group. */
  disabled?: boolean;
  /** Marks the entire input group as invalid. */
  invalid?: boolean;
}

/**
 * Composite container uniting an {@link InputGroupInput} or {@link InputGroupTextarea}
 * with inline or block {@link InputGroupAddon}s, {@link InputGroupText}, and {@link InputGroupButton}s.
 */
export function InputGroup({
  className,
  size = "m",
  effect = "none",
  disabled = false,
  invalid = false,
  children,
  ...props
}: InputGroupProps) {
  const contextValue = React.useMemo(
    () => ({ size, disabled, invalid }),
    [size, disabled, invalid],
  );

  return (
    <InputGroupContext.Provider value={contextValue}>
      <div
        role="group"
        data-slot="input-group"
        data-disabled={disabled ? "true" : undefined}
        data-invalid={invalid ? "true" : undefined}
        className={cn(inputGroupVariants({ size, effect }), className)}
        {...props}
      >
        {children}
      </div>
    </InputGroupContext.Provider>
  );
}
