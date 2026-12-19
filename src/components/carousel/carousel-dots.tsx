"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useCarousel } from "./carousel-context";

/**
 * Props accepted by {@link CarouselDots}.
 */
export type CarouselDotsProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Interactive dot indicator bar reflecting and controlling the active slide of a {@link Carousel}.
 */
export function CarouselDots({ className, ...props }: CarouselDotsProps) {
  const { snapCount, selectedIndex, scrollTo } = useCarousel();

  if (snapCount <= 1) {
    return null;
  }

  return (
    <div
      data-slot="carousel-dots"
      role="tablist"
      aria-label="Slide pagination"
      className={cn("mt-3 gap-1.5 flex items-center justify-center", className)}
      {...props}
    >
      {Array.from({ length: snapCount }, (_, index) => {
        const isActive = index === selectedIndex;
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to slide ${index + 1}`}
            data-active={isActive ? "true" : undefined}
            onClick={() => scrollTo(index)}
            className={cn(
              "h-2 cursor-pointer rounded-full transition-all duration-150 outline-none focus-visible:shadow-(--focus-ring)",
              isActive
                ? "w-5 bg-(--color-primary-vibrant)"
                : "w-2 bg-(--accent) hover:bg-(--color-grey-vibrant)",
            )}
          />
        );
      })}
    </div>
  );
}
