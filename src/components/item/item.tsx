import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { Separator } from "../separator/separator";

export type ItemGroupProps = React.HTMLAttributes<HTMLDivElement>;

export function ItemGroup({ className, ...props }: ItemGroupProps) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn("group/item-group flex flex-col", className)}
      {...props}
    />
  );
}

export type ItemSeparatorProps = React.ComponentProps<typeof Separator>;

export function ItemSeparator({ className, ...props }: ItemSeparatorProps) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-1", className)}
      {...props}
    />
  );
}

export const itemVariants = cva(
  "group/item text-xs flex w-full flex-wrap items-center rounded-(--radius-md) border border-transparent transition-colors duration-150 outline-none focus-visible:shadow-(--focus-ring)",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-(--border)",
        muted: "bg-(--accent)/60",
      },
      size: {
        default: "gap-3 p-3",
        sm: "gap-2.5 px-3 py-2",
        xs: "gap-2 px-2.5 py-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ItemProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof itemVariants> {}

export function Item({
  className,
  variant = "default",
  size = "default",
  ...props
}: ItemProps) {
  return (
    <div
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export const itemMediaVariants = cva(
  "gap-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-8 [&_svg:not([class*='size-'])]:size-4 rounded-(--radius-sm) border border-(--border) bg-(--accent)",
        image:
          "size-10 overflow-hidden rounded-(--radius-sm) [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface ItemMediaProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof itemMediaVariants> {}

export function ItemMedia({
  className,
  variant = "default",
  ...props
}: ItemMediaProps) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  );
}

export type ItemContentProps = React.HTMLAttributes<HTMLDivElement>;

export function ItemContent({ className, ...props }: ItemContentProps) {
  return (
    <div
      data-slot="item-content"
      className={cn("gap-1 flex flex-1 flex-col", className)}
      {...props}
    />
  );
}

export type ItemTitleProps = React.HTMLAttributes<HTMLDivElement>;

export function ItemTitle({ className, ...props }: ItemTitleProps) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "gap-2 text-xs font-medium flex w-fit items-center text-(--foreground)",
        className,
      )}
      {...props}
    />
  );
}

export type ItemDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

export function ItemDescription({ className, ...props }: ItemDescriptionProps) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "text-xs leading-normal line-clamp-2 text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export type ItemActionsProps = React.HTMLAttributes<HTMLDivElement>;

export function ItemActions({ className, ...props }: ItemActionsProps) {
  return (
    <div
      data-slot="item-actions"
      className={cn("gap-2 flex items-center", className)}
      {...props}
    />
  );
}

export type ItemHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export function ItemHeader({ className, ...props }: ItemHeaderProps) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "gap-2 flex basis-full items-center justify-between",
        className,
      )}
      {...props}
    />
  );
}

export type ItemFooterProps = React.HTMLAttributes<HTMLDivElement>;

export function ItemFooter({ className, ...props }: ItemFooterProps) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "gap-2 flex basis-full items-center justify-between",
        className,
      )}
      {...props}
    />
  );
}
