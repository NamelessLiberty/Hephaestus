"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useInputGroup } from "./input-group-context";

/**
 * Supported compact sizes for {@link InputGroupButton}.
 */
export type InputGroupButtonSize = "xs" | "s" | "icon-xs" | "icon-s";

/**
 * Class-variance-authority definition for {@link InputGroupButton}.
 */
export const inputGroupButtonVariants = cva("shadow-none", {
  variants: {
    size: {
      xs: "h-6 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3.5",
      s: "h-7 gap-1.5 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-4",
      "icon-xs": "size-6 p-0 [&_svg:not([class*='size-'])]:size-3.5",
      "icon-s": "size-7 p-0 [&_svg:not([class*='size-'])]:size-4",
    },
  },
  defaultVariants: {
    size: "xs",
  },
});

/**
 * Props accepted by {@link InputGroupButton}.
 */
export interface InputGroupButtonProps
  extends
    Omit<ButtonElementProps, "size" | "type">,
    VariantProps<typeof inputGroupButtonVariants> {
  /** Compact button size tailored for {@link InputGroupAddon}. Defaults to `"xs"`. */
  size?: InputGroupButtonSize;
  /** HTML button type. Defaults to `"button"`. */
  type?: "button" | "submit" | "reset";
}

/**
 * Compact {@link Button} tailored for placement inside an {@link InputGroupAddon}.
 */
export function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  disabled,
  ...props
}: InputGroupButtonProps) {
  const group = useInputGroup();
  const isIconOnly = size === "icon-xs" || size === "icon-s";

  return (
    <Button
      type={type}
      variant={variant}
      size={size === "s" || size === "icon-s" ? "s" : "xs"}
      iconOnly={isIconOnly}
      disabled={disabled ?? group?.disabled}
      data-slot="input-group-button"
      data-size={size}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}
