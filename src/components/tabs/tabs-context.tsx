"use client";

import * as React from "react";

/**
 * Supported orientations for {@link Tabs}.
 */
export type TabsOrientation = "horizontal" | "vertical";

/**
 * Supported visual styles for {@link TabsList}.
 */
export type TabsVariant = "default" | "line" | "pill";

/**
 * Supported sizes for {@link TabsList} and {@link TabsTrigger}.
 */
export type TabsSize = "s" | "m" | "l";

/**
 * Context value shared by {@link Tabs} with its list, triggers, and panels.
 */
export interface TabsContextValue {
  /** Currently active tab value. */
  value: string | undefined;
  /** Selects a new active tab value. */
  setValue: (value: string) => void;
  /** Layout orientation. */
  orientation: TabsOrientation;
  /** Base ID used to associate tabs and panels via ARIA attributes. */
  baseId: string;
}

/**
 * React context for {@link Tabs}.
 */
export const TabsContext = React.createContext<TabsContextValue | null>(null);

/**
 * Reads the nearest {@link TabsContext}. Throws if used outside {@link Tabs}.
 */
export function useTabs(): TabsContextValue {
  const ctx = React.useContext(TabsContext);
  if (!ctx) {
    throw new Error("Tabs subcomponents must be rendered inside <Tabs>.");
  }
  return ctx;
}

/**
 * Context value shared by {@link TabsList} with {@link TabsTrigger} children.
 */
export interface TabsListContextValue {
  /** Visual variant of the tab list. */
  variant: TabsVariant;
  /** Size token of the tab list. */
  size: TabsSize;
}

/**
 * React context for {@link TabsList}.
 */
export const TabsListContext = React.createContext<TabsListContextValue>({
  variant: "default",
  size: "m",
});

/**
 * Reads the nearest {@link TabsListContext}.
 */
export function useTabsList(): TabsListContextValue {
  return React.useContext(TabsListContext);
}
