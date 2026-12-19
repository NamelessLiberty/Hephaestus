"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported diff/highlight variants for {@link CodeBlockLine}.
 */
export type CodeBlockLineVariant =
  "default" | "added" | "removed" | "highlighted";

/**
 * Class-variance-authority definition for {@link CodeBlockLine}.
 */
export const codeBlockLineVariants = cva(
  [
    "relative -mx-4 block min-h-lh px-4 group-data-[size=s]/code-block:-mx-3 group-data-[size=s]/code-block:px-3",
    "before:min-w-6 before:text-end before:text-(--color-grey-vibrant) before:opacity-60",
    "after:absolute after:start-1 after:top-0 after:select-none",
    "in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3",
    "in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "",
        added:
          "bg-[color-mix(in_srgb,var(--color-positive-vibrant)_12%,transparent)] after:text-(--color-positive-vibrant) after:content-['+']",
        removed:
          "bg-[color-mix(in_srgb,var(--color-negative-vibrant)_12%,transparent)] after:text-(--color-negative-vibrant) after:content-['−']",
        highlighted:
          "bg-[color-mix(in_srgb,var(--color-primary-vibrant)_12%,transparent)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/**
 * Props accepted by {@link CodeBlockLine}.
 */
export type CodeBlockLineProps = React.ComponentPropsWithoutRef<"span"> &
  VariantProps<typeof codeBlockLineVariants> & {
    /** Line emphasis or diff state. Defaults to `"default"`. */
    variant?: CodeBlockLineVariant;
  };

/**
 * Single logical code line inside {@link CodeBlockContent}, supporting line numbers and diff states.
 */
export function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: CodeBlockLineProps) {
  const isEmpty =
    children === undefined ||
    children === null ||
    children === "" ||
    (Array.isArray(children) && children.length === 0);

  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={cn(codeBlockLineVariants({ variant }), className)}
      {...props}
    >
      <span data-slot="code-block-line-content" className="min-w-0">
        {isEmpty ? "\n" : children}
      </span>
    </span>
  );
}
