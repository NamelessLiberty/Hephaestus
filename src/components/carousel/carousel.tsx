"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { CarouselContext } from "./carousel-context";
import type {
  CarouselAlign,
  CarouselApi,
  CarouselOptions,
  CarouselOrientation,
} from "./carousel-context";

const DEFAULT_SLIDES_TO_SCROLL = 1;
const CENTER_DIVISOR = 2;
const SCROLL_EPSILON = 2;

type CarouselMetrics = {
  selectedIndex: number;
  snapCount: number;
  canPrev: boolean;
  canNext: boolean;
};

function getTargetDelta(
  viewportRect: DOMRect,
  slideRect: DOMRect,
  orientation: CarouselOrientation,
  align: CarouselAlign,
): number {
  if (orientation === "vertical") {
    if (align === "center") {
      return (
        slideRect.top -
        viewportRect.top -
        (viewportRect.height - slideRect.height) / CENTER_DIVISOR
      );
    }
    if (align === "end") {
      return slideRect.bottom - viewportRect.bottom;
    }
    return slideRect.top - viewportRect.top;
  }

  if (align === "center") {
    return (
      slideRect.left -
      viewportRect.left -
      (viewportRect.width - slideRect.width) / CENTER_DIVISOR
    );
  }
  if (align === "end") {
    return slideRect.right - viewportRect.right;
  }
  return slideRect.left - viewportRect.left;
}

function measureCarousel(
  viewport: HTMLDivElement | null,
  track: HTMLDivElement | null,
  orientation: CarouselOrientation,
  align: CarouselAlign,
  loop: boolean,
): CarouselMetrics {
  if (viewport === null || track === null) {
    return { selectedIndex: 0, snapCount: 0, canPrev: false, canNext: false };
  }

  const slides = Array.from(track.children) as HTMLElement[];
  const snapCount = slides.length;
  if (snapCount === 0) {
    return { selectedIndex: 0, snapCount: 0, canPrev: false, canNext: false };
  }

  const viewportRect = viewport.getBoundingClientRect();
  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;

  slides.forEach((slide, index) => {
    const distance = Math.abs(
      getTargetDelta(
        viewportRect,
        slide.getBoundingClientRect(),
        orientation,
        align,
      ),
    );
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });

  if (loop && snapCount > 1) {
    return {
      selectedIndex: bestIndex,
      snapCount,
      canPrev: true,
      canNext: true,
    };
  }

  const lastSlide = slides[snapCount - 1];
  if (lastSlide === undefined) {
    return {
      selectedIndex: bestIndex,
      snapCount,
      canPrev: false,
      canNext: false,
    };
  }
  const lastEndDelta =
    orientation === "vertical"
      ? lastSlide.getBoundingClientRect().bottom - viewportRect.bottom
      : lastSlide.getBoundingClientRect().right - viewportRect.right;

  return {
    selectedIndex: bestIndex,
    snapCount,
    canPrev: bestIndex > 0,
    canNext: bestIndex < snapCount - 1 && lastEndDelta > SCROLL_EPSILON,
  };
}

function scrollCarouselToIndex(
  viewport: HTMLDivElement | null,
  track: HTMLDivElement | null,
  rawIndex: number,
  orientation: CarouselOrientation,
  align: CarouselAlign,
  loop: boolean,
) {
  if (viewport === null || track === null) {
    return;
  }
  const slides = Array.from(track.children) as HTMLElement[];
  if (slides.length === 0) {
    return;
  }
  const targetIndex = loop
    ? ((rawIndex % slides.length) + slides.length) % slides.length
    : Math.max(0, Math.min(slides.length - 1, rawIndex));

  const slide = slides[targetIndex];
  if (slide === undefined) {
    return;
  }
  const delta = getTargetDelta(
    viewport.getBoundingClientRect(),
    slide.getBoundingClientRect(),
    orientation,
    align,
  );

  viewport.scrollBy({
    left: orientation === "horizontal" ? delta : 0,
    top: orientation === "vertical" ? delta : 0,
    behavior: "smooth",
  });
}

function useCarouselController(
  orientation: CarouselOrientation,
  align: CarouselAlign,
  loop: boolean,
  step: number,
  setApi?: (api: CarouselApi) => void,
) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [metrics, setMetrics] = React.useState<CarouselMetrics>({
    selectedIndex: 0,
    snapCount: 0,
    canPrev: false,
    canNext: false,
  });

  const syncMetrics = React.useCallback(() => {
    const next = measureCarousel(
      viewportRef.current,
      trackRef.current,
      orientation,
      align,
      loop,
    );
    setMetrics((prev) =>
      prev.selectedIndex === next.selectedIndex &&
      prev.snapCount === next.snapCount &&
      prev.canPrev === next.canPrev &&
      prev.canNext === next.canNext
        ? prev
        : next,
    );
  }, [orientation, align, loop]);

  React.useEffect(() => {
    syncMetrics();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (viewport === null || track === null) {
      return;
    }
    const observer = new ResizeObserver(syncMetrics);
    observer.observe(viewport);
    observer.observe(track);
    viewport.addEventListener("scroll", syncMetrics, { passive: true });
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", syncMetrics);
    };
  }, [syncMetrics]);

  const scrollTo = React.useCallback(
    (rawIndex: number) => {
      scrollCarouselToIndex(
        viewportRef.current,
        trackRef.current,
        rawIndex,
        orientation,
        align,
        loop,
      );
    },
    [orientation, align, loop],
  );

  const scrollPrev = React.useCallback(() => {
    scrollTo(metrics.selectedIndex - step);
  }, [scrollTo, metrics.selectedIndex, step]);

  const scrollNext = React.useCallback(() => {
    scrollTo(metrics.selectedIndex + step);
  }, [scrollTo, metrics.selectedIndex, step]);

  const api = React.useMemo<CarouselApi>(
    () => ({
      scrollPrev,
      scrollNext,
      scrollTo,
      canScrollPrev: () => metrics.canPrev,
      canScrollNext: () => metrics.canNext,
      selectedScrollSnap: () => metrics.selectedIndex,
      scrollSnapList: () =>
        Array.from({ length: metrics.snapCount }, (_, idx) => idx),
    }),
    [scrollPrev, scrollNext, scrollTo, metrics],
  );

  React.useEffect(() => {
    setApi?.(api);
  }, [api, setApi]);

  return {
    viewportRef,
    trackRef,
    metrics,
    scrollPrev,
    scrollNext,
    scrollTo,
    api,
  };
}

/**
 * Props accepted by {@link Carousel}.
 */
export type CarouselProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Scroll orientation (`"horizontal"` or `"vertical"`). Defaults to `"horizontal"`. */
  orientation?: CarouselOrientation;
  /** Carousel behavior options (`loop`, `align`, `slidesToScroll`). */
  opts?: CarouselOptions;
  /** Callback invoked with the imperative {@link CarouselApi} once mounted. */
  setApi?: (api: CarouselApi) => void;
};

/**
 * Accessible slide carousel built on native smooth scroll-snap with keyboard, touch, and API controls.
 */
export function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  className,
  children,
  onKeyDownCapture,
  ...props
}: CarouselProps) {
  const align = opts?.align ?? "start";
  const loop = opts?.loop ?? false;
  const step = opts?.slidesToScroll ?? DEFAULT_SLIDES_TO_SCROLL;

  const {
    viewportRef,
    trackRef,
    metrics,
    scrollPrev,
    scrollNext,
    scrollTo,
    api,
  } = useCarouselController(orientation, align, loop, step, setApi);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDownCapture?.(event);
    if (event.defaultPrevented) {
      return;
    }
    const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    if (event.key === prevKey) {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === nextKey) {
      event.preventDefault();
      scrollNext();
    }
  };

  const ctxValue = React.useMemo(
    () => ({
      viewportRef,
      trackRef,
      orientation,
      opts,
      scrollPrev,
      scrollNext,
      scrollTo,
      canScrollPrev: metrics.canPrev,
      canScrollNext: metrics.canNext,
      selectedIndex: metrics.selectedIndex,
      snapCount: metrics.snapCount,
      api,
    }),
    [
      viewportRef,
      trackRef,
      orientation,
      opts,
      scrollPrev,
      scrollNext,
      scrollTo,
      metrics,
      api,
    ],
  );

  return (
    <CarouselContext.Provider value={ctxValue}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        data-orientation={orientation}
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}
