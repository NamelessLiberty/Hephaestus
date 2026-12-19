"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

export type CardContentPadding = "default" | "none" | "s" | "m" | "l";

const CARD_CONTENT_PADDING_CLASSES: Record<CardContentPadding, string> = {
  default: "px-(--card-spacing)",
  none: "p-0",
  s: "p-2.5",
  m: "p-4",
  l: "p-6",
};

/**
 * Props accepted by {@link CardContent}.
 */
export interface CardContentProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Padding preset. Defaults to `"default"` (`px-(--card-spacing)`). */
  padding?: CardContentPadding;
}

/**
 * Main body content area of a {@link Card}.
 */
export function CardContent({
  padding = "default",
  className,
  ...props
}: CardContentProps) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        CARD_CONTENT_PADDING_CLASSES[padding] ?? "px-(--card-spacing)",
        "text-start text-(--foreground)",
        className,
      )}
      {...props}
    />
  );
}
