"use client";

import * as React from "react";

/**
 * Supported layout orientations for {@link Carousel}.
 */
export type CarouselOrientation = "horizontal" | "vertical";

/**
 * Alignment of the active slide within the {@link Carousel} viewport.
 */
export type CarouselAlign = "start" | "center" | "end";

/**
 * Configuration options accepted by {@link Carousel}.
 */
export type CarouselOptions = {
  /** Wrap around from the last slide to the first and vice versa. Defaults to `false`. */
  loop?: boolean;
  /** Alignment of snapped slides within the viewport. Defaults to `"start"`. */
  align?: CarouselAlign;
  /** Number of slides to advance per previous/next step. Defaults to `1`. */
  slidesToScroll?: number;
};

/**
 * Imperative control API exposed by {@link Carousel} via `setApi`.
 */
export type CarouselApi = {
  /** Scrolls to the previous slide (or wraps when `loop` is enabled). */
  scrollPrev: () => void;
  /** Scrolls to the next slide (or wraps when `loop` is enabled). */
  scrollNext: () => void;
  /** Scrolls smoothly to the slide at `index`. */
  scrollTo: (index: number) => void;
  /** Returns `true` when scrolling backward is possible. */
  canScrollPrev: () => boolean;
  /** Returns `true` when scrolling forward is possible. */
  canScrollNext: () => boolean;
  /** Returns the index of the currently active slide. */
  selectedScrollSnap: () => number;
  /** Returns the list of zero-based slide indices. */
  scrollSnapList: () => number[];
};

/**
 * Context value shared across {@link Carousel} and its subcomponents.
 */
export type CarouselContextValue = {
  /** Scrollable viewport element ref. */
  viewportRef: React.RefObject<HTMLDivElement | null>;
  /** Flex track element ref containing {@link CarouselItem} slides. */
  trackRef: React.RefObject<HTMLDivElement | null>;
  /** Active orientation (`"horizontal"` or `"vertical"`). */
  orientation: CarouselOrientation;
  /** Carousel options. */
  opts?: CarouselOptions;
  /** Scrolls to the previous slide. */
  scrollPrev: () => void;
  /** Scrolls to the next slide. */
  scrollNext: () => void;
  /** Scrolls to a specific zero-based slide index. */
  scrollTo: (index: number) => void;
  /** Whether backward navigation is currently available. */
  canScrollPrev: boolean;
  /** Whether forward navigation is currently available. */
  canScrollNext: boolean;
  /** Currently active zero-based slide index. */
  selectedIndex: number;
  /** Total number of slide items. */
  snapCount: number;
  /** Imperative API object. */
  api: CarouselApi;
};

export const CarouselContext = React.createContext<CarouselContextValue | null>(
  null,
);

/**
 * Returns the nearest {@link CarouselContextValue}, throwing if called outside a {@link Carousel}.
 */
export function useCarousel(): CarouselContextValue {
  const ctx = React.useContext(CarouselContext);
  if (ctx === null) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return ctx;
}
