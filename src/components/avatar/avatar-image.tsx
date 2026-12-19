"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "../../lib/utils";
import { useAvatar } from "./avatar-context";

/**
 * Props accepted by {@link AvatarImage}.
 */
export type AvatarImageProps = React.ComponentPropsWithoutRef<"img">;

/**
 * Image layer inside {@link Avatar}. Automatically updates the avatar's fallback visibility
 * on load, error, or cached completion.
 */
export function AvatarImage({
  className,
  src,
  alt = "",
  onLoad,
  onError,
  ...props
}: AvatarImageProps) {
  const { imageStatus, setImageStatus } = useAvatar();
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useLayoutEffect(() => {
    if (!src) {
      setImageStatus("error");
      return;
    }
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageStatus("loaded");
    } else {
      setImageStatus("loading");
    }
  }, [src, setImageStatus]);

  if (!src || imageStatus === "error") {
    return null;
  }

  return (
    <Image
      ref={imgRef}
      src={typeof src === "string" ? src : ""}
      alt={alt}
      width={96}
      height={96}
      loading="eager"
      unoptimized
      data-slot="avatar-image"
      data-state={imageStatus}
      onLoad={(e) => {
        setImageStatus("loaded");
        onLoad?.(e);
      }}
      onError={(e) => {
        setImageStatus("error");
        onError?.(e);
      }}
      className={cn(
        "aspect-square size-full rounded-[inherit] object-cover",
        imageStatus !== "loaded" &&
          "inset-0 pointer-events-none absolute opacity-0",
        className,
      )}
      {...(props as Omit<
        React.ComponentPropsWithoutRef<typeof Image>,
        "src" | "alt"
      >)}
    />
  );
}
