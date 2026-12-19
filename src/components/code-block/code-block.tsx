"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported visual variants for {@link CodeBlock}.
 */
export type CodeBlockVariant = "default" | "outline" | "filled" | "destructive";

/**
 * Supported size presets for {@link CodeBlock}.
 */
export type CodeBlockSize = "s" | "m" | "l";

/**
 * Supported surface effects for {@link CodeBlock}.
 */
export type CodeBlockEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link CodeBlock}.
 */
export const codeBlockVariants = cva(
  [
    "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-(--radius-md) text-sm",
    "has-[>[data-slot=code-block-content]:focus-visible]:shadow-(--focus-ring)",
    "data-[size=s]:text-xs",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border border-(--border) bg-(--surface) text-(--foreground)",
        outline: "border border-(--border) bg-transparent text-(--foreground)",
        filled: "border border-transparent bg-(--accent) text-(--foreground)",
        destructive:
          "border border-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)] bg-[color-mix(in_srgb,var(--color-negative-vibrant)_8%,var(--surface))] text-(--color-negative-vibrant)",
      },
      size: {
        s: "text-xs",
        m: "text-sm",
        l: "text-sm",
      },
      effect: {
        none: "",
        frost:
          "border border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "m",
      effect: "none",
    },
  },
);

/**
 * Props accepted by {@link CodeBlock}.
 */
export type CodeBlockProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof codeBlockVariants> & {
    /** Visual surface variant. Defaults to `"default"`. */
    variant?: CodeBlockVariant;
    /** Size preset. Defaults to `"m"`. */
    size?: CodeBlockSize;
    /** Surface glass/blur effect. Defaults to `"none"`. */
    effect?: CodeBlockEffect;
  };

/**
 * Root container for code snippets with optional header, copy actions, Shiki highlighting, and footer.
 */
export function CodeBlock({
  className,
  variant = "default",
  size = "m",
  effect = "none",
  ...props
}: CodeBlockProps) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn(codeBlockVariants({ variant, size, effect }), className)}
      {...props}
    />
  );
}
