"use client";

import * as React from "react";

import type { PriorityColor } from "../../types";

/**
 * Shared context state provided by {@link Alert} to its subcomponents.
 */
export interface AlertContextValue {
  /** Active priority level controlling color tokens and default icon. */
  priority: PriorityColor;
  /** Auto-dismiss duration in milliseconds, if configured and not overridden by actions. */
  duration?: number;
  /** Whether the auto-dismiss countdown is currently paused. */
  isPaused: boolean;
  /** Triggers alert dismissal (respecting controlled/uncontrolled state). */
  dismiss: () => void;
  /** Indicates whether a close handler or uncontrolled dismiss is available. */
  canDismiss: boolean;
  /** Registers whether {@link AlertControls} has active action children (forces persistence). */
  setHasControls: (hasControls: boolean) => void;
}

/**
 * React context connecting {@link Alert} with {@link AlertIcon}, {@link AlertHeader},
 * {@link AlertBody}, and {@link AlertControls}.
 */
export const AlertContext = React.createContext<AlertContextValue | null>(null);

/**
 * Reads the nearest {@link AlertContext} value, or `null` when used outside an {@link Alert}.
 *
 * @returns The enclosing alert context, if present.
 */
export function useAlert(): AlertContextValue | null {
  return React.useContext(AlertContext);
}
