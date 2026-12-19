"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { IconPhoto } from "../../icons";
import { cn } from "../../lib/utils";
import { Badge, type BadgeVariant } from "../badge/badge";

export type ImageAspectRatio =
  "auto" | "1/1" | "2/3" | "3/4" | "4/3" | "16/9" | "6/1";

export type ImageFit = "cover" | "contain";
export type ImageRounded = "none" | "s" | "m" | "l";
export type ImageBadgePosition =
  "top-left" | "top-right" | "bottom-left" | "bottom-right";

const IMAGE_BADGE_POSITION_CLASSES: Record<ImageBadgePosition, string> = {
  "top-left": "top-2 start-2",
  "top-right": "top-2 end-2",
  "bottom-left": "bottom-2 start-2",
  "bottom-right": "bottom-2 end-2",
};

export const imageVariants = cva(
  "relative block w-full overflow-hidden border border-(--border) bg-(--surface)",
  {
    variants: {
      aspectRatio: {
        auto: "",
        "1/1": "aspect-square",
        "2/3": "aspect-[2/3]",
        "3/4": "aspect-[3/4]",
        "4/3": "aspect-[4/3]",
        "16/9": "aspect-video",
        "6/1": "aspect-[6/1]",
      },
      rounded: {
        none: "rounded-none",
        s: "rounded-(--radius-sm)",
        m: "rounded-(--radius-md)",
        l: "rounded-(--radius-lg)",
      },
    },
    defaultVariants: {
      aspectRatio: "2/3",
      rounded: "m",
    },
  },
);

export interface ImageProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof imageVariants> {
  /** Image URL; renders an empty placeholder when omitted or empty. */
  src?: string | null;
  /** Accessible alt text. */
  alt?: string;
  /** Aspect ratio preset. Defaults to `"2/3"`. */
  aspectRatio?: ImageAspectRatio;
  /** Object-fit behavior. Defaults to `"cover"`. */
  fit?: ImageFit;
  /** Border radius preset. Defaults to `"m"`. */
  rounded?: ImageRounded;
  /** Optional overlay badge label (e.g. `"MAIN"`). */
  badge?: string;
  /** Corner position for `badge`. Defaults to `"bottom-left"`. */
  badgePosition?: ImageBadgePosition;
  /** Visual variant for `badge`. Defaults to `"dim"`. */
  badgeVariant?: BadgeVariant;
}

/**
 * Generic theme-aware image container with aspect ratio presets and empty-state placeholder.
 */
export function Image({
  src,
  alt = "",
  aspectRatio = "2/3",
  fit = "cover",
  rounded = "m",
  badge,
  badgePosition = "bottom-left",
  badgeVariant = "dim",
  className,
  ...props
}: ImageProps) {
  const [failed, setFailed] = React.useState(false);
  const trimmedSrc = typeof src === "string" ? src.trim() : "";
  const hasSrc = trimmedSrc.length > 0 && !failed;

  React.useEffect(() => {
    setFailed(false);
  }, [trimmedSrc]);

  return (
    <div
      data-slot="image"
      className={cn(imageVariants({ aspectRatio, rounded }), className)}
      {...props}
    >
      {hasSrc ? (
        <img
          src={trimmedSrc}
          alt={alt}
          onError={() => setFailed(true)}
          className={cn(
            "size-full",
            fit === "contain" ? "object-contain" : "object-cover",
          )}
        />
      ) : (
        <div className="min-h-24 flex size-full items-center justify-center bg-(--accent)/40 text-(--color-grey-vibrant)">
          <IconPhoto className="size-6 opacity-60" />
        </div>
      )}
      {badge ? (
        <Badge
          variant={badgeVariant}
          size="xs"
          effect="blur"
          className={cn(
            "tracking-wide pointer-events-none absolute z-10 uppercase",
            IMAGE_BADGE_POSITION_CLASSES[badgePosition],
          )}
        >
          {badge}
        </Badge>
      ) : null}
    </div>
  );
}
