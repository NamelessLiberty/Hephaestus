"use client";

import * as React from "react";
import { IconChevronLeft } from "../../icons";

import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useCarousel } from "./carousel-context";

export type CarouselControlPlacement = "outside" | "inside";

/**
 * Props accepted by {@link CarouselPrevious}.
 */
export type CarouselPreviousProps = Omit<
  ButtonElementProps,
  "href" | "onClick"
> & {
  /** Optional click handler invoked before scrolling backward. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Button placement relative to the carousel viewport. Defaults to `"outside"`. */
  placement?: CarouselControlPlacement;
};

/**
 * Navigation button that scrolls its parent {@link Carousel} to the previous slide.
 */
export function CarouselPrevious({
  className,
  variant = "outline",
  size = "s",
  iconOnly = true,
  placement = "outside",
  disabled,
  onClick,
  children,
  ...props
}: CarouselPreviousProps) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) {
      scrollPrev();
    }
  };

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      iconOnly={iconOnly}
      disabled={disabled ?? !canScrollPrev}
      onClick={handleClick}
      className={cn(
        "absolute z-10 touch-manipulation rounded-full",
        orientation === "horizontal"
          ? cn(
              "top-1/2 -translate-y-1/2 active:-translate-y-[calc(50%-1px)]",
              placement === "inside" ? "start-2" : "-start-11",
            )
          : cn(
              "start-1/2 -translate-x-1/2 rotate-90 rtl:translate-x-1/2",
              placement === "inside" ? "top-2" : "-top-11",
            ),
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <IconChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          <span className="sr-only">Previous slide</span>
        </>
      )}
    </Button>
  );
}
