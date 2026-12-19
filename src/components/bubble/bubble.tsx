import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

export const bubbleVariants = cva(
  "gap-1 px-3.5 py-2.5 text-sm leading-relaxed relative flex max-w-[85%] flex-col rounded-(--radius-lg)",
  {
    variants: {
      variant: {
        default: "border border-(--border) bg-(--surface) text-(--foreground)",
        primary: "text-white bg-(--color-primary-vibrant)",
        muted: "bg-(--accent) text-(--foreground)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BubbleProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bubbleVariants> {}

export function Bubble({
  className,
  variant = "default",
  ...props
}: BubbleProps) {
  return (
    <div
      data-slot="bubble"
      className={cn(bubbleVariants({ variant, className }))}
      {...props}
    />
  );
}

export type BubbleGroupProps = React.HTMLAttributes<HTMLDivElement>;

export function BubbleGroup({ className, ...props }: BubbleGroupProps) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("gap-1.5 flex flex-col", className)}
      {...props}
    />
  );
}

export type BubbleContentProps = React.HTMLAttributes<HTMLDivElement>;

export function BubbleContent({ className, ...props }: BubbleContentProps) {
  return (
    <div
      data-slot="bubble-content"
      className={cn("break-words", className)}
      {...props}
    />
  );
}

export type BubbleReactionsProps = React.HTMLAttributes<HTMLDivElement>;

export function BubbleReactions({ className, ...props }: BubbleReactionsProps) {
  return (
    <div
      data-slot="bubble-reactions"
      className={cn("mt-1 gap-1 flex flex-wrap items-center", className)}
      {...props}
    />
  );
}
