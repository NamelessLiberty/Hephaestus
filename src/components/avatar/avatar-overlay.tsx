"use client";

import * as React from "react";
import { IconCamera } from "../../icons";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link AvatarOverlay}.
 */
export interface AvatarOverlayProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Shows the overlay only when hovering/focusing the parent {@link Avatar}. Defaults to `true`. */
  visibleOnHover?: boolean;
}

/**
 * Frosted interactive or informational overlay rendered inside an {@link Avatar}
 * beneath {@link AvatarFrame} and {@link AvatarBadge}. Defaults to a camera icon when `children` is omitted.
 */
export function AvatarOverlay({
  className,
  visibleOnHover = true,
  children,
  ...props
}: AvatarOverlayProps) {
  return (
    <div
      data-slot="avatar-overlay"
      className={cn(
        "inset-0 absolute z-10 flex items-center justify-center rounded-[inherit] bg-(--frost-bg) text-(--foreground) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))] transition-opacity duration-150",
        visibleOnHover
          ? "opacity-0 group-focus-within/avatar:opacity-100 group-hover/avatar:opacity-100"
          : "opacity-100",
        "[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children ?? <IconCamera aria-hidden="true" />}
    </div>
  );
}
