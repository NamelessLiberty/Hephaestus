"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useAvatar } from "./avatar-context";

/**
 * Props accepted by {@link AvatarFallback}.
 */
export type AvatarFallbackProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Fallback initials or icon displayed inside {@link Avatar} while {@link AvatarImage}
 * is loading, missing, or has failed to load.
 */
export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  const { imageStatus } = useAvatar();

  if (imageStatus === "loaded") {
    return null;
  }

  return (
    <div
      data-slot="avatar-fallback"
      className={cn(
        "font-medium flex size-full items-center justify-center rounded-[inherit] bg-(--accent) text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}
