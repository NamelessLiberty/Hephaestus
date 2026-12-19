"use client";

import * as React from "react";

/**
 * Supported size tokens for {@link Button} and {@link ButtonGroup}.
 */
export type ButtonSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Supported visual variant tokens for {@link Button}.
 */
export type ButtonVariant =
  | "outline"
  | "primary"
  | "secondary"
  | "dim"
  | "ghost"
  | "link"
  | "icon"
  | "destructive";

/**
 * Supported visual effect tokens for {@link Button}.
 */
export type ButtonEffect = "none" | "frost" | "blur" | "shimmer";

/**
 * Shared configuration propagated from {@link ButtonGroup} to nested {@link Button} instances.
 */
export interface ButtonGroupContextValue {
  /** Shared size applied to child buttons unless overridden locally. */
  size?: ButtonSize;
  /** Shared visual variant applied to child buttons unless overridden locally. */
  variant?: ButtonVariant;
  /** Shared visual effect applied to child buttons unless overridden locally. */
  effect?: ButtonEffect;
  /** Disables all child buttons in the group when `true`. */
  disabled?: boolean;
}

/**
 * React context used by {@link ButtonGroup} to provide shared defaults to child {@link Button} components.
 */
export const ButtonGroupContext =
  React.createContext<ButtonGroupContextValue | null>(null);

/**
 * Reads the nearest {@link ButtonGroupContext} value, or `null` when used outside a {@link ButtonGroup}.
 *
 * @returns The inherited button group configuration, if present.
 */
export function useButtonGroup(): ButtonGroupContextValue | null {
  return React.useContext(ButtonGroupContext);
}
