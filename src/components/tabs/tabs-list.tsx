"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { TabsListContext, useTabs } from "./tabs-context";
import type { TabsSize, TabsVariant } from "./tabs-context";

/**
 * Class-variance-authority definition for {@link TabsList}.
 */
export const tabsListVariants = cva(
  "group/tabs-list inline-flex items-center text-(--color-grey-vibrant) select-none",
  {
    variants: {
      variant: {
        default:
          "p-1 gap-1 rounded-(--radius-md) border border-(--border) bg-(--surface)",
        line: "gap-1 pb-0 group-data-[orientation=vertical]/tabs:pe-1 border-b border-(--border) bg-transparent group-data-[orientation=vertical]/tabs:border-e group-data-[orientation=vertical]/tabs:border-b-0",
        pill: "gap-1 bg-transparent",
      },
      orientation: {
        horizontal: "flex-row",
        vertical: "flex-col items-stretch",
      },
      fullWidth: {
        true: "w-full",
        false: "w-fit",
      },
    },
    defaultVariants: {
      variant: "default",
      orientation: "horizontal",
      fullWidth: false,
    },
  },
);

/**
 * Props accepted by {@link TabsList}.
 */
export interface TabsListProps
  extends
    React.ComponentPropsWithoutRef<"div">,
    Omit<VariantProps<typeof tabsListVariants>, "orientation"> {
  /** Visual variant. Defaults to `"default"`. */
  variant?: TabsVariant;
  /** Trigger size propagated to {@link TabsTrigger} children. Defaults to `"m"`. */
  size?: TabsSize;
  /** Stretches the tab list to full container width. */
  fullWidth?: boolean;
}

/**
 * Keyboard-navigable container of {@link TabsTrigger} buttons.
 */
export function TabsList({
  className,
  variant = "default",
  size = "m",
  fullWidth = false,
  onKeyDown,
  children,
  ...props
}: TabsListProps) {
  const { orientation } = useTabs();
  const listRef = React.useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !listRef.current) return;
    const triggers = Array.from(
      listRef.current.querySelectorAll<HTMLButtonElement>(
        "[role=tab]:not([disabled])",
      ),
    );
    const currentIndex = triggers.indexOf(
      document.activeElement as HTMLButtonElement,
    );
    if (currentIndex === -1 || triggers.length === 0) return;

    const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    let nextIdx: number | null = null;
    if (e.key === nextKey) nextIdx = (currentIndex + 1) % triggers.length;
    else if (e.key === prevKey)
      nextIdx = (currentIndex - 1 + triggers.length) % triggers.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = triggers.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      triggers[nextIdx]?.focus();
      triggers[nextIdx]?.click();
    }
  };

  const contextValue = React.useMemo(
    () => ({ variant, size }),
    [variant, size],
  );

  return (
    <TabsListContext.Provider value={contextValue}>
      <div
        ref={listRef}
        role="tablist"
        aria-orientation={orientation}
        data-slot="tabs-list"
        data-variant={variant}
        data-size={size}
        onKeyDown={handleKeyDown}
        className={cn(
          tabsListVariants({ variant, orientation, fullWidth }),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </TabsListContext.Provider>
  );
}
