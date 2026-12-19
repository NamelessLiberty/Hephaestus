import type * as React from "react";

/**
 * Supported surface effects for {@link Dock}.
 */
export type DockEffect = "none" | "frost" | "blur";

/**
 * Vertical edge placement for {@link Dock}.
 */
export type DockPosition = "bottom" | "top";

/**
 * Single navigation item rendered inside {@link Dock}.
 */
export type DockItemData = {
  /** Optional unique key. */
  id?: string;
  /** Short visible label rendered beneath the icon. */
  label: string;
  /** Optional URL navigated to when clicked. */
  href?: string;
  /** Leading icon element. */
  icon?: React.ReactNode;
  /** Optional count or status badge. */
  badge?: string | number;
  /** Explicit active state override. */
  isActive?: boolean;
  /** Optional click callback. */
  onClick?: () => void;
  /** Nested sub-items revealed on long-press or secondary trigger. */
  children?: DockItemData[];
  /** Custom JSX element replacing the default pill. */
  component?: React.ReactNode;
};
