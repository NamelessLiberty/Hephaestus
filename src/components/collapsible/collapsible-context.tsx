"use client";

import * as React from "react";

/**
 * Context value shared between {@link Collapsible}, {@link CollapsibleTrigger}, and {@link CollapsibleContent}.
 */
export type CollapsibleContextValue = {
  /** Whether the collapsible panel is currently expanded. */
  open: boolean;
  /** Updates the open state. */
  onOpenChange: (open: boolean) => void;
  /** Disables interaction on both trigger and panel. */
  disabled: boolean;
  /** Unique DOM id shared between `aria-controls` and the content panel. */
  contentId: string;
};

export const CollapsibleContext =
  React.createContext<CollapsibleContextValue | null>(null);

/**
 * Returns the nearest {@link CollapsibleContextValue}, throwing if called outside a {@link Collapsible}.
 */
export function useCollapsible(): CollapsibleContextValue {
  const ctx = React.useContext(CollapsibleContext);
  if (ctx === null) {
    throw new Error("useCollapsible must be used within a <Collapsible />");
  }
  return ctx;
}
