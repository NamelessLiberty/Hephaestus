"use client";

import * as React from "react";

/**
 * Supported sizes for {@link Avatar} and {@link AvatarGroupCount}.
 */
export type AvatarSize = "xs" | "s" | "m" | "l" | "xl";

/**
 * Loading lifecycle state of {@link AvatarImage}.
 */
export type AvatarImageStatus = "idle" | "loading" | "loaded" | "error";

/**
 * Context value shared by {@link Avatar} with its image, fallback, badge, and overlay children.
 */
export interface AvatarContextValue {
  /** Avatar size token. */
  size: AvatarSize;
  /** Current image load status. */
  imageStatus: AvatarImageStatus;
  /** Updates the image load status. */
  setImageStatus: (status: AvatarImageStatus) => void;
}

/**
 * React context for {@link Avatar}.
 */
export const AvatarContext = React.createContext<AvatarContextValue | null>(
  null,
);

/**
 * Reads the nearest {@link AvatarContext}. Throws if used outside {@link Avatar}.
 */
export function useAvatar(): AvatarContextValue {
  const ctx = React.useContext(AvatarContext);
  if (!ctx) {
    throw new Error("Avatar subcomponents must be rendered inside <Avatar>.");
  }
  return ctx;
}
