"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useTabs } from "./tabs-context";

/**
 * Props accepted by {@link TabsContent}.
 */
export interface TabsContentProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Tab identifier matching a {@link TabsTrigger} `value`. */
  value: string;
  /** Keeps the panel mounted in the DOM when inactive (hidden via `hidden`). */
  forceMount?: boolean;
}

/**
 * Content panel displayed when its matching {@link TabsTrigger} is active.
 */
export function TabsContent({
  className,
  value,
  forceMount = false,
  ...props
}: TabsContentProps) {
  const { value: activeValue, baseId } = useTabs();
  const isActive = activeValue === value;

  if (!isActive && !forceMount) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={!isActive}
      tabIndex={0}
      data-slot="tabs-content"
      data-state={isActive ? "active" : "inactive"}
      className={cn("text-sm flex-1 outline-none", className)}
      {...props}
    />
  );
}
