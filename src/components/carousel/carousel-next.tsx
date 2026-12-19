"use client";

import * as React from "react";
import { IconChevronRight } from "../../icons";

import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useCarousel } from "./carousel-context";

import type { CarouselControlPlacement } from "./carousel-previous";

/**
 * Props accepted by {@link CarouselNext}.
 */
export type CarouselNextProps = Omit<ButtonElementProps, "href" | "onClick"> & {
  /** Optional click handler invoked before scrolling forward. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Button placement relative to the carousel viewport. Defaults to `"outside"`. */
  placement?: CarouselControlPlacement;
};

/**
 * Navigation button that scrolls its parent {@link Carousel} to the next slide.
 */
export function CarouselNext({
  className,
  variant = "outline",
  size = "s",
  iconOnly = true,
  placement = "outside",
  disabled,
  onClick,
  children,
  ...props
}: CarouselNextProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) {
      scrollNext();
    }
  };

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      iconOnly={iconOnly}
      disabled={disabled ?? !canScrollNext}
      onClick={handleClick}
      className={cn(
        "absolute z-10 touch-manipulation rounded-full",
        orientation === "horizontal"
          ? cn(
              "top-1/2 -translate-y-1/2 active:-translate-y-[calc(50%-1px)]",
              placement === "inside" ? "end-2" : "-end-11",
            )
          : cn(
              "start-1/2 -translate-x-1/2 rotate-90 rtl:translate-x-1/2",
              placement === "inside" ? "bottom-2" : "-bottom-11",
            ),
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <IconChevronRight className="rtl:rotate-180" aria-hidden="true" />
          <span className="sr-only">Next slide</span>
        </>
      )}
    </Button>
  );
}
