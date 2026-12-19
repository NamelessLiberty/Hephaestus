"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { useAvatar } from "./avatar-context";

/**
 * Supported status indicator presets for {@link AvatarBadge}.
 */
export type AvatarBadgeStatus = "online" | "away" | "busy" | "offline";

/**
 * Supported corner positions for {@link AvatarBadge}.
 */
export type AvatarBadgePosition =
  "bottom-end" | "top-end" | "bottom-start" | "top-start";

/**
 * Class-variance-authority definition for {@link AvatarBadge}.
 */
export const avatarBadgeVariants = cva(
  "absolute z-30 inline-flex items-center justify-center rounded-full ring-2 ring-(--background) select-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      status: {
        online: "text-white bg-(--color-positive-vibrant)",
        away: "bg-(--color-warning-vibrant) text-[#09090b]",
        busy: "text-white bg-(--color-negative-vibrant)",
        offline: "bg-(--background) text-(--color-grey-vibrant)",
      },
      position: {
        "bottom-end": "-end-0.5 -bottom-0.5",
        "top-end": "-end-0.5 -top-0.5",
        "bottom-start": "-start-0.5 -bottom-0.5",
        "top-start": "-start-0.5 -top-0.5",
      },
      size: {
        xs: "size-2.5 [&_svg]:size-1.5",
        s: "size-3 [&_svg]:size-2",
        m: "size-3.5 [&_svg]:size-2.5",
        l: "size-4 [&_svg]:size-2.5",
        xl: "size-5 [&_svg]:size-3",
      },
    },
    defaultVariants: {
      status: "online",
      position: "bottom-end",
      size: "m",
    },
  },
);

const DEFAULT_STATUS_GLYPHS: Record<AvatarBadgeStatus, React.ReactNode> = {
  online: (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M3 6.2L5.1 8.3L9.2 3.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  away: (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2.1a4.1 4.1 0 1 0 2.8 6.4 3.3 3.3 0 0 1-2.8-6.4Z" />
    </svg>
  ),
  busy: (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <rect x="2.5" y="5" width="7" height="2" rx="1" />
    </svg>
  ),
  offline: (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="3.75" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  ),
};

/**
 * Props accepted by {@link AvatarBadge}.
 */
export interface AvatarBadgeProps
  extends
    React.ComponentPropsWithoutRef<"span">,
    Omit<VariantProps<typeof avatarBadgeVariants>, "size"> {
  /** Semantic status indicator preset. Defaults to `"online"`. */
  status?: AvatarBadgeStatus;
  /** Logical corner placement. Defaults to `"bottom-end"`. */
  position?: AvatarBadgePosition;
}

/**
 * Corner status badge anchored to an {@link Avatar} with distinct status glyphs.
 */
export function AvatarBadge({
  className,
  status = "online",
  position = "bottom-end",
  children,
  ...props
}: AvatarBadgeProps) {
  const { size } = useAvatar();

  return (
    <span
      data-slot="avatar-badge"
      data-status={status}
      className={cn(avatarBadgeVariants({ status, position, size }), className)}
      {...props}
    >
      {children ?? DEFAULT_STATUS_GLYPHS[status]}
    </span>
  );
}
