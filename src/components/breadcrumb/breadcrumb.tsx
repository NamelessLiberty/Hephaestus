import * as React from "react";

import { IconChevronRight, IconDots } from "../../icons";
import { cn } from "../../lib/utils";

export type BreadcrumbProps = React.ComponentPropsWithoutRef<"nav">;

export function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={className}
      {...props}
    />
  );
}

export type BreadcrumbListProps = React.ComponentPropsWithoutRef<"ol">;

export function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "gap-1.5 text-xs sm:gap-2 flex flex-wrap items-center break-words text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export type BreadcrumbItemProps = React.ComponentPropsWithoutRef<"li">;

export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("gap-1.5 inline-flex items-center", className)}
      {...props}
    />
  );
}

export type BreadcrumbLinkProps = React.ComponentPropsWithoutRef<"a">;

export function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <a
      data-slot="breadcrumb-link"
      className={cn(
        "transition-colors hover:text-(--foreground) focus-visible:shadow-(--focus-ring) focus-visible:outline-none",
        className,
      )}
      {...props}
    />
  );
}

export type BreadcrumbPageProps = React.ComponentPropsWithoutRef<"span">;

export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-medium text-(--foreground)", className)}
      {...props}
    />
  );
}

export type BreadcrumbSeparatorProps = React.ComponentPropsWithoutRef<"li">;

export function BreadcrumbSeparator({
  children,
  className,
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <IconChevronRight />}
    </li>
  );
}

export type BreadcrumbEllipsisProps = React.ComponentPropsWithoutRef<"span">;

export function BreadcrumbEllipsis({
  className,
  ...props
}: BreadcrumbEllipsisProps) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "size-6 [&>svg]:size-4 flex items-center justify-center",
        className,
      )}
      {...props}
    >
      <IconDots />
      <span className="sr-only">More</span>
    </span>
  );
}
