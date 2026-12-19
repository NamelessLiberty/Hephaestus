"use client";

import * as React from "react";
import Link from "next/link";
import { IconDots } from "../../icons";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { Badge } from "../badge/badge";
import { Popover } from "../popover/popover";
import { PopoverContent } from "../popover/popover-content";
import { PopoverTrigger } from "../popover/popover-trigger";
import { isSidebarHrefActive } from "../sidebar/sidebar-utils";
import { DockItem } from "./dock-item";
import type { DockEffect, DockItemData, DockPosition } from "./dock-types";
import { useDockScrollVisibility } from "./use-dock-scroll";

const DEFAULT_MAX_VISIBLE = 4;

/**
 * Class-variance-authority definition for {@link Dock}.
 */
export const dockVariants = cva(
  "gap-1 p-1.5 pointer-events-auto flex items-center rounded-full border shadow-(--shadow-lg) transition-all duration-200",
  {
    variants: {
      effect: {
        none: "border-(--border) bg-(--surface) text-(--foreground)",
        frost:
          "border-(--frost-border) bg-(--frost-bg) text-(--foreground) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "border-(--border) bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] text-(--foreground) [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      effect: "frost",
    },
  },
);

/**
 * Props accepted by {@link Dock}.
 */
export type DockProps = React.ComponentPropsWithoutRef<"nav"> &
  VariantProps<typeof dockVariants> & {
    /** Navigation items rendered inside the dock. */
    items: DockItemData[];
    /** Current route pathname used to highlight active items. */
    pathname?: string;
    /** Maximum primary items shown before collapsing extras into an overflow menu. Defaults to `4`. */
    maxVisible?: number;
    /** Surface glass/blur effect. Defaults to `"frost"`. */
    effect?: DockEffect;
    /** Edge position when rendered fixed (`"bottom"` or `"top"`). Defaults to `"bottom"`. */
    position?: DockPosition;
    /** Automatically hides the dock when scrolled past the top buffer. Defaults to `false`. */
    hideOnScroll?: boolean;
    /** Renders inline in preview/showcase containers instead of fixed viewport positioning. Defaults to `false`. */
    isPreview?: boolean;
    /** Optional leading slot (e.g. app launcher button). */
    leading?: React.ReactNode;
    /** Optional trailing slot (e.g. profile avatar). */
    trailing?: React.ReactNode;
    /** Callback invoked when any dock item or overflow item is selected. */
    onNavigate?: (item: DockItemData) => void;
  };

function DockOverflowMenu({
  items,
  pathname,
  onNavigate,
}: {
  items: DockItemData[];
  pathname?: string;
  onNavigate?: (item: DockItemData) => void;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        variant="ghost"
        size="s"
        className="h-12 min-w-14 gap-0.5 px-2.5 flex-col rounded-full text-(--foreground)/75 hover:text-(--foreground)"
      >
        <IconDots className="size-5" aria-hidden="true" />
        <span className="leading-tight font-medium text-[10px]">More</span>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" className="w-56 p-2">
        <div className="gap-1 flex flex-col">
          {items.map((item, idx) => {
            const active =
              item.isActive !== undefined
                ? item.isActive
                : isSidebarHrefActive(pathname, item.href);
            const rowClass = cn(
              "h-9 gap-2 px-2.5 text-xs font-medium flex w-full cursor-pointer items-center justify-between rounded-(--radius-md) text-start transition-colors",
              active
                ? "font-semibold bg-[color-mix(in_srgb,var(--color-primary-vibrant)_16%,transparent)] text-(--color-primary-vibrant)"
                : "text-(--foreground) hover:bg-(--accent)",
            );
            const inner = (
              <>
                <span className="min-w-0 gap-2 [&_svg]:size-4 flex items-center [&_svg]:shrink-0">
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined ? (
                  <Badge size="xs" variant="secondary">
                    {item.badge}
                  </Badge>
                ) : null}
              </>
            );

            return item.href !== undefined ? (
              <Link
                key={item.id ?? item.label ?? idx}
                href={item.href}
                className={rowClass}
                onClick={() => {
                  item.onClick?.();
                  onNavigate?.(item);
                  setOpen(false);
                }}
              >
                {inner}
              </Link>
            ) : (
              <button
                key={item.id ?? item.label ?? idx}
                type="button"
                className={rowClass}
                onClick={() => {
                  item.onClick?.();
                  onNavigate?.(item);
                  setOpen(false);
                }}
              >
                {inner}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * Floating mobile/app navigation dock with glass effects, long-press sub-menus, overflow popover, and scroll visibility.
 */
export function Dock({
  items,
  pathname,
  maxVisible = DEFAULT_MAX_VISIBLE,
  effect = "frost",
  position = "bottom",
  hideOnScroll = false,
  isPreview = false,
  leading,
  trailing,
  onNavigate,
  className,
  ...props
}: DockProps) {
  const visibleByScroll = useDockScrollVisibility(
    hideOnScroll && !isPreview,
    pathname,
  );

  const primaryItems = items.slice(0, maxVisible);
  const overflowItems = items.slice(maxVisible);

  return (
    <nav
      aria-label="Dock navigation"
      data-slot="dock"
      data-position={position}
      data-visible={visibleByScroll ? "true" : "false"}
      className={cn(
        isPreview
          ? "relative mx-auto w-fit max-w-full"
          : "inset-x-0 px-4 pointer-events-none fixed z-40 flex justify-center",
        !isPreview && (position === "top" ? "top-4" : "bottom-4"),
        !visibleByScroll &&
          (position === "top"
            ? "-translate-y-24 opacity-0"
            : "translate-y-24 opacity-0"),
        "transition-all duration-200",
        className,
      )}
      {...props}
    >
      <div className={dockVariants({ effect })}>
        {leading}
        {primaryItems.map((item, idx) => (
          <DockItem
            key={item.id ?? item.label ?? idx}
            item={item}
            pathname={pathname}
            onNavigate={onNavigate}
            isPreview={isPreview}
          />
        ))}
        {overflowItems.length > 0 ? (
          <DockOverflowMenu
            items={overflowItems}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ) : null}
        {trailing}
      </div>
    </nav>
  );
}
