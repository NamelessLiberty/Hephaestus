"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useCarousel } from "./carousel-context";

/**
 * Props accepted by {@link CarouselContent}.
 */
export type CarouselContentProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Optional class name applied to the outer scrollable viewport container. */
  viewportClassName?: string;
};

/**
 * Scroll-snap viewport and flex slide track for {@link CarouselItem} elements.
 */
export function CarouselContent({
  className,
  viewportClassName,
  ...props
}: CarouselContentProps) {
  const { viewportRef, trackRef, orientation } = useCarousel();

  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      className={cn(
        "overflow-hidden scroll-smooth",
        orientation === "horizontal"
          ? "snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
          : "snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto [&::-webkit-scrollbar]:hidden",
        viewportClassName,
      )}
    >
      <div
        ref={trackRef}
        className={cn(
          "gap-4 flex",
          orientation === "vertical" && "h-full flex-col",
          className,
        )}
        {...props}
      />
    </div>
  );
}
