"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "../../lib/utils";

/**
 * Props accepted by {@link AvatarFrame}.
 */
export interface AvatarFrameProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Decorative frame image URL rendered over the avatar perimeter. */
  src?: string;
  /** Accessible alt text for the frame image. Defaults to `"Avatar frame"`. */
  alt?: string;
}

/**
 * Decorative frame layer anchored around an {@link Avatar}, rendered above
 * {@link AvatarImage} and {@link AvatarOverlay} and below {@link AvatarBadge}.
 */
export function AvatarFrame({
  className,
  src,
  alt = "Avatar frame",
  children,
  ...props
}: AvatarFrameProps) {
  if (!src && !children) {
    return null;
  }

  return (
    <div
      data-slot="avatar-frame"
      aria-hidden={children ? undefined : true}
      className={cn(
        "pointer-events-none absolute -inset-[16%] z-20 max-w-none select-none",
        className,
      )}
      {...props}
    >
      {children ?? (
        <Image
          src={src!}
          alt={alt}
          fill
          sizes="96px"
          loading="eager"
          unoptimized
          className="object-contain"
        />
      )}
    </div>
  );
}
