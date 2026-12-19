"use client";

import * as React from "react";
import Link from "next/link";

import { cn } from "../../lib/utils";
import { Badge } from "../badge/badge";
import { isSidebarHrefActive } from "../sidebar/sidebar-utils";
import type { DockItemData } from "./dock-types";

const LONG_PRESS_MS = 450;

/**
 * Props accepted by {@link DockItem}.
 */
export type DockItemProps = {
  /** Dock item configuration. */
  item: DockItemData;
  /** Current pathname used to determine active state. */
  pathname?: string;
  /** Optional navigation callback invoked on item or child selection. */
  onNavigate?: (item: DockItemData) => void;
  /** Disables navigation in preview mode. */
  isPreview?: boolean;
};

function DockSubMenu({
  items,
  pathname,
  onClose,
  onNavigate,
}: {
  items: DockItemData[];
  pathname?: string;
  onClose: () => void;
  onNavigate?: (item: DockItemData) => void;
}) {
  return (
    <div
      data-slot="dock-submenu"
      className="mb-3 max-h-64 min-w-44 gap-0.5 p-1.5 absolute start-1/2 bottom-full z-50 flex -translate-x-1/2 flex-col overflow-y-auto rounded-(--radius-lg) border border-(--frost-border) bg-(--frost-bg) shadow-(--shadow-lg) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))] rtl:translate-x-1/2"
      onClick={(event) => event.stopPropagation()}
    >
      {items.map((child, idx) => {
        const active =
          child.isActive !== undefined
            ? child.isActive
            : isSidebarHrefActive(pathname, child.href);

        if (child.component !== undefined) {
          return (
            <div key={child.id ?? child.label ?? idx} onClick={onClose}>
              {child.component}
            </div>
          );
        }

        const inner = (
          <>
            <span className="min-w-0 gap-2 [&_svg]:size-4 flex flex-1 items-center [&_svg]:shrink-0">
              {child.icon}
              <span className="text-xs font-medium truncate">
                {child.label}
              </span>
            </span>
            {child.badge !== undefined ? (
              <Badge size="xs" variant="secondary">
                {child.badge}
              </Badge>
            ) : null}
          </>
        );

        const rowClass = cn(
          "h-8 gap-2 px-2.5 flex w-full cursor-pointer items-center justify-between rounded-(--radius-md) text-start transition-colors",
          active
            ? "font-semibold bg-[color-mix(in_srgb,var(--color-primary-vibrant)_16%,transparent)] text-(--color-primary-vibrant)"
            : "text-(--foreground) hover:bg-(--accent)",
        );

        if (child.href !== undefined) {
          return (
            <Link
              key={child.id ?? child.label ?? idx}
              href={child.href}
              className={rowClass}
              onClick={() => {
                child.onClick?.();
                onNavigate?.(child);
                onClose();
              }}
            >
              {inner}
            </Link>
          );
        }

        return (
          <button
            key={child.id ?? child.label ?? idx}
            type="button"
            className={rowClass}
            onClick={() => {
              child.onClick?.();
              onNavigate?.(child);
              onClose();
            }}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
}

function useDockLongPress(hasChildren: boolean, onOpenMenu: () => void) {
  const timerRef = React.useRef<number | null>(null);
  const longPressedRef = React.useRef(false);

  const startPress = () => {
    if (!hasChildren) return;
    longPressedRef.current = false;
    timerRef.current = window.setTimeout(() => {
      longPressedRef.current = true;
      onOpenMenu();
    }, LONG_PRESS_MS);
  };

  const cancelPress = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  return { longPressedRef, startPress, cancelPress };
}

function DockPillContent({
  item,
  isActive,
}: {
  item: DockItemData;
  isActive: boolean;
}) {
  return (
    <>
      {isActive ? (
        <span
          aria-hidden="true"
          className="inset-0 pointer-events-none absolute rounded-full bg-[color-mix(in_srgb,var(--color-primary-vibrant)_14%,transparent)]"
        />
      ) : null}
      <span
        className={cn(
          "[&>svg]:size-5 relative z-10 transition-transform duration-150",
          isActive && "scale-105",
        )}
      >
        {item.icon}
      </span>
      <span className="max-w-16 leading-tight font-medium relative z-10 truncate text-[10px]">
        {item.label}
      </span>
      {item.badge !== undefined ? (
        <Badge
          size="xs"
          variant="primary"
          className="top-0.5 end-1 h-4 px-1 absolute z-20 text-[9px]"
        >
          {item.badge}
        </Badge>
      ) : null}
    </>
  );
}

/**
 * Individual pill control inside {@link Dock}, supporting active indicators, badges, and long-press sub-menus.
 */
export function DockItem({
  item,
  pathname,
  onNavigate,
  isPreview = false,
}: DockItemProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const hasChildren = item.children !== undefined && item.children.length > 0;
  const isActive =
    item.isActive !== undefined
      ? item.isActive
      : isSidebarHrefActive(pathname, item.href);

  const { longPressedRef, startPress, cancelPress } = useDockLongPress(
    hasChildren,
    () => setMenuOpen(true),
  );

  React.useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const handleClick = (event: React.MouseEvent) => {
    if (isPreview) {
      event.preventDefault();
      return;
    }
    if (longPressedRef.current) {
      event.preventDefault();
      longPressedRef.current = false;
      return;
    }
    if (hasChildren && item.href === undefined) {
      event.preventDefault();
      setMenuOpen((prev) => !prev);
      return;
    }
    item.onClick?.();
    onNavigate?.(item);
  };

  if (item.component !== undefined) {
    return <div className="flex items-center">{item.component}</div>;
  }

  const pillClass = cn(
    "h-12 min-w-14 gap-0.5 px-2.5 relative flex flex-1 cursor-pointer flex-col items-center justify-center rounded-full transition-all duration-150 outline-none select-none",
    "focus-visible:shadow-(--focus-ring)",
    isActive
      ? "font-semibold text-(--color-primary-vibrant)"
      : "text-(--foreground)/75 hover:text-(--foreground)",
  );

  const pressHandlers = {
    onClick: handleClick,
    onMouseDown: startPress,
    onTouchStart: startPress,
    onMouseUp: cancelPress,
    onTouchEnd: cancelPress,
    onMouseLeave: cancelPress,
  };

  return (
    <div
      ref={containerRef}
      data-slot="dock-item"
      className="relative flex flex-1 flex-col items-center"
    >
      {item.href !== undefined ? (
        <Link href={item.href} className={pillClass} {...pressHandlers}>
          <DockPillContent item={item} isActive={isActive} />
        </Link>
      ) : (
        <button type="button" className={pillClass} {...pressHandlers}>
          <DockPillContent item={item} isActive={isActive} />
        </button>
      )}

      {menuOpen && item.children !== undefined ? (
        <DockSubMenu
          items={item.children}
          pathname={pathname}
          onClose={() => setMenuOpen(false)}
          onNavigate={onNavigate}
        />
      ) : null}
    </div>
  );
}
