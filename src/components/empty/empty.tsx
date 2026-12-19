import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

export type EmptyProps = React.HTMLAttributes<HTMLDivElement>;

export function Empty({ className, ...props }: EmptyProps) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "min-w-0 gap-4 p-8 flex w-full flex-1 flex-col items-center justify-center rounded-(--radius-lg) border border-dashed border-(--border) text-center text-balance",
        className,
      )}
      {...props}
    />
  );
}

export type EmptyHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export function EmptyHeader({ className, ...props }: EmptyHeaderProps) {
  return (
    <div
      data-slot="empty-header"
      className={cn("max-w-sm gap-2 flex flex-col items-center", className)}
      {...props}
    />
  );
}

export const emptyMediaVariants = cva(
  "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-10 [&_svg:not([class*='size-'])]:size-5 flex shrink-0 items-center justify-center rounded-(--radius-md) bg-(--accent) text-(--foreground)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface EmptyMediaProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof emptyMediaVariants> {}

export function EmptyMedia({
  className,
  variant = "default",
  ...props
}: EmptyMediaProps) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  );
}

export type EmptyTitleProps = React.HTMLAttributes<HTMLDivElement>;

export function EmptyTitle({ className, ...props }: EmptyTitleProps) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "text-sm font-semibold tracking-tight text-(--foreground)",
        className,
      )}
      {...props}
    />
  );
}

export type EmptyDescriptionProps = React.HTMLAttributes<HTMLDivElement>;

export function EmptyDescription({
  className,
  ...props
}: EmptyDescriptionProps) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-xs leading-relaxed text-(--color-grey-vibrant) [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-(--color-primary-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export type EmptyContentProps = React.HTMLAttributes<HTMLDivElement>;

export function EmptyContent({ className, ...props }: EmptyContentProps) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "max-w-sm min-w-0 gap-3 text-xs flex w-full flex-col items-center text-balance",
        className,
      )}
      {...props}
    />
  );
}
