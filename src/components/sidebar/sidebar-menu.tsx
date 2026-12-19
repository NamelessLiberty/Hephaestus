"use client";

import * as React from "react";
import Link from "next/link";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { useSidebar } from "../../providers/sidebar-provider";
import { Tooltip } from "../tooltip/tooltip";
import { TooltipContent } from "../tooltip/tooltip-content";
import { TooltipTrigger } from "../tooltip/tooltip-trigger";

/**
 * Props accepted by {@link SidebarMenu}.
 */
export type SidebarMenuProps = React.ComponentPropsWithoutRef<"ul"> & {
  /** Surface effect for the menu section container. Defaults to `"frost"`. */
  effect?: "none" | "frost" | "blur";
};

/**
 * Vertical list container for {@link SidebarMenuItem} entries.
 */
export function SidebarMenu({
  className,
  effect = "frost",
  ...props
}: SidebarMenuProps) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={cn(
        "min-w-0 gap-1 p-1.5 flex w-full flex-col rounded-(--radius-lg) border transition-colors",
        effect === "frost" &&
          "border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        effect === "blur" &&
          "border-(--border) bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
        effect === "none" && "border-(--border)/60 bg-(--background)/50",
        "group-data-[collapsible=icon]/sidebar:p-1 group-data-[collapsible=icon]/sidebar:items-center",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Props accepted by {@link SidebarMenuItem}.
 */
export type SidebarMenuItemProps = React.ComponentPropsWithoutRef<"li">;

/**
 * Individual list item wrapper inside {@link SidebarMenu}.
 */
export function SidebarMenuItem({ className, ...props }: SidebarMenuItemProps) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={cn("group/menu-item relative w-full list-none", className)}
      {...props}
    />
  );
}

export const sidebarMenuButtonVariants = cva(
  [
    "flex w-full cursor-pointer items-center gap-2.5 rounded-(--radius-md) px-2.5 py-2 text-start text-sm font-medium transition-colors duration-150 outline-none",
    "text-(--foreground) hover:bg-(--accent) hover:text-(--foreground)",
    "focus-visible:shadow-(--focus-ring)",
    "disabled:pointer-events-none disabled:opacity-50",
    "data-[active=true]:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_14%,transparent)] data-[active=true]:font-semibold data-[active=true]:text-(--color-primary-vibrant)",
    "group-data-[collapsible=icon]/sidebar:size-9 group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:p-0",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      size: {
        s: "py-1.5 text-xs",
        m: "py-2 text-sm",
        l: "py-2.5 text-sm",
      },
    },
    defaultVariants: {
      size: "m",
    },
  },
);

/**
 * Props accepted by {@link SidebarMenuButton}.
 */
export type SidebarMenuButtonProps = React.ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof sidebarMenuButtonVariants> & {
    /** Optional URL; renders an `<a>` element instead of `<button>` when provided. */
    href?: string;
    /** Marks the item as active. */
    isActive?: boolean;
    /** Optional tooltip text displayed when the sidebar is collapsed to icon mode. */
    tooltip?: React.ReactNode;
  };

/**
 * Interactive navigation button or link inside {@link SidebarMenuItem}, with automatic collapsed tooltip support.
 */
export function SidebarMenuButton({
  className,
  size = "m",
  href,
  isActive = false,
  tooltip,
  children,
  ...props
}: SidebarMenuButtonProps) {
  const { state, isMobile } = useSidebar();
  const showTooltip =
    tooltip !== undefined && state === "collapsed" && !isMobile;

  const control =
    href !== undefined ? (
      <Link
        href={href}
        data-slot="sidebar-menu-button"
        data-active={isActive ? "true" : undefined}
        className={cn(sidebarMenuButtonVariants({ size }), className)}
        {...(props as Omit<
          React.ComponentPropsWithoutRef<typeof Link>,
          "href"
        >)}
      >
        {children}
      </Link>
    ) : (
      <button
        type="button"
        data-slot="sidebar-menu-button"
        data-active={isActive ? "true" : undefined}
        className={cn(sidebarMenuButtonVariants({ size }), className)}
        {...props}
      >
        {children}
      </button>
    );

  if (!showTooltip) {
    return control;
  }

  return (
    <Tooltip>
      <TooltipTrigger className="w-full">{control}</TooltipTrigger>
      <TooltipContent side="right">{tooltip}</TooltipContent>
    </Tooltip>
  );
}
