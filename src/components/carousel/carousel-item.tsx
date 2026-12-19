"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useCarousel } from "./carousel-context";

export type CarouselItemBasis =
  "full" | "1/2" | "1/3" | "1/4" | "1/5" | "1/6" | "1/8" | "auto";

export const CAROUSEL_ITEM_BASIS_CLASSES: Record<CarouselItemBasis, string> = {
  full: "basis-full",
  "1/2": "basis-1/2",
  "1/3": "basis-1/3",
  "1/4": "basis-1/4",
  "1/5": "basis-1/5",
  "1/6": "basis-1/6",
  "1/8": "basis-1/8",
  auto: "basis-auto",
};

/**
 * Props accepted by {@link CarouselItem}.
 */
export interface CarouselItemProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Slide width basis preset. Defaults to `"full"`. */
  basis?: CarouselItemBasis;
}

/**
 * Individual slide container rendered inside {@link CarouselContent}.
 */
export function CarouselItem({
  basis = "full",
  className,
  ...props
}: CarouselItemProps) {
  const { opts } = useCarousel();
  const align = opts?.align ?? "start";

  const snapAlignClass =
    align === "center"
      ? "snap-center"
      : align === "end"
        ? "snap-end"
        : "snap-start";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0",
        CAROUSEL_ITEM_BASIS_CLASSES[basis] ?? "basis-full",
        snapAlignClass,
        className,
      )}
      {...props}
    />
  );
}
