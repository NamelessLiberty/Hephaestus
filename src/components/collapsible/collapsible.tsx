"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { CollapsibleContext } from "./collapsible-context";

/**
 * Supported visual variants for {@link Collapsible}.
 */
export type CollapsibleVariant = "ghost" | "default" | "outline" | "filled";

/**
 * Supported size presets for {@link Collapsible}.
 */
export type CollapsibleSize = "s" | "m" | "l";

/**
 * Supported surface effects for {@link Collapsible}.
 */
export type CollapsibleEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link Collapsible}.
 */
export const collapsibleVariants = cva(
  "group/collapsible flex flex-col rounded-(--radius-md) text-(--foreground) transition-colors duration-150",
  {
    variants: {
      variant: {
        ghost: "",
        default: "border border-(--border) bg-(--surface) shadow-(--shadow-sm)",
        outline: "border border-(--border) bg-transparent",
        filled: "border border-transparent bg-(--accent)",
      },
      size: {
        s: "[--collapsible-gap:0.75rem] [--collapsible-padding:1rem]",
        m: "[--collapsible-gap:1rem] [--collapsible-padding:1.25rem]",
        l: "[--collapsible-gap:1.25rem] [--collapsible-padding:1.5rem]",
      },
      effect: {
        none: "",
        frost:
          "border border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    compoundVariants: [
      {
        variant: ["default", "outline", "filled"],
        className: "gap-(--collapsible-gap) p-(--collapsible-padding)",
      },
      {
        effect: ["frost", "blur"],
        className: "gap-(--collapsible-gap) p-(--collapsible-padding)",
      },
    ],
    defaultVariants: {
      variant: "ghost",
      size: "m",
      effect: "none",
    },
  },
);

/**
 * Props accepted by {@link Collapsible}.
 */
export type CollapsibleProps = React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof collapsibleVariants> & {
    /** Visual surface style. Defaults to `"ghost"`. */
    variant?: CollapsibleVariant;
    /** Internal spacing preset. Defaults to `"m"`. */
    size?: CollapsibleSize;
    /** Surface glass/blur effect. Defaults to `"none"`. */
    effect?: CollapsibleEffect;
    /** Controlled expanded state. */
    open?: boolean;
    /** Initial uncontrolled expanded state. Defaults to `false`. */
    defaultOpen?: boolean;
    /** Callback invoked when the expanded state changes. */
    onOpenChange?: (open: boolean) => void;
    /** Disables toggling via {@link CollapsibleTrigger}. */
    disabled?: boolean;
  };

/**
 * Interactive disclosure container that expands and collapses a {@link CollapsibleContent} panel.
 */
export function Collapsible({
  className,
  variant = "ghost",
  size = "m",
  effect = "none",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  children,
  ...props
}: CollapsibleProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const contentId = React.useId();
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (disabled) {
        return;
      }
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [disabled, isControlled, onOpenChange],
  );

  const ctxValue = React.useMemo(
    () => ({
      open,
      onOpenChange: handleOpenChange,
      disabled,
      contentId,
    }),
    [open, handleOpenChange, disabled, contentId],
  );

  return (
    <CollapsibleContext.Provider value={ctxValue}>
      <div
        data-slot="collapsible"
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "true" : undefined}
        className={cn(
          collapsibleVariants({ variant, size, effect }),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}
