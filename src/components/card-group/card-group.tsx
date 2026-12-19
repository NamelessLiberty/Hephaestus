"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconLayoutGrid,
} from "../../icons";
import { Button } from "../button/button";
import { Card } from "../card/card";
import { Carousel } from "../carousel/carousel";
import { CarouselContent } from "../carousel/carousel-content";
import type {
  CarouselApi,
  CarouselOptions,
} from "../carousel/carousel-context";
import { useCarousel } from "../carousel/carousel-context";
import { CarouselItem } from "../carousel/carousel-item";
import { Grid } from "../grid/grid";
import { Text } from "../text/text";

export type CardGroupOrientation = "horizontal" | "vertical";
export type CardGroupVariant = "none" | "card" | "ghost";
export type CardGroupTitlePosition = "start" | "end";
export type CardGroupControlsPlacement = "header" | "floating" | "none";
export type CardGroupLayout = "carousel" | "grid";
export type CardGroupGap =
  "none" | "xs" | "s" | "m" | "l" | "xl" | "sm" | "md" | "lg" | (string & {});

export interface CardGroupProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "title"
> {
  /** Section title. */
  title?: React.ReactNode;
  /** Optional secondary subtitle or description. */
  subtitle?: React.ReactNode;
  /** Placement of the title: `"start"` (controls on end) or `"end"` (controls on start). */
  titlePosition?: CardGroupTitlePosition;
  /** Layout orientation: `"horizontal"` (default) or `"vertical"`. */
  orientation?: CardGroupOrientation;
  /** Maximum number of stacked rows/items per slide in carousel mode, or max rows when paired with `columnCount`. */
  rowCount?: number;
  /** Fixed number of columns in grid mode. */
  columnCount?: number;
  /** Minimum column width in responsive grid mode. Defaults to `"10rem"`. */
  minColumnWidth?: string;
  /** Shorthand to render items in a static CSS grid instead of a carousel. */
  grid?: boolean;
  /** Layout mode: `"carousel"` (default) or `"grid"`. */
  layout?: CardGroupLayout;
  /** Container surface style: `"none"` (transparent), `"card"` (Hephaestus `Card`), or `"ghost"`. */
  variant?: CardGroupVariant;
  /** Spacing between cards: `"none" | "xs" | "s" | "m" | "l" | "xl"` (also accepts `"sm" | "md" | "lg"` or custom class). */
  gap?: CardGroupGap;
  /** Where scroll controls are rendered: `"header"`, `"floating"` (default), or `"none"`. */
  controlsPlacement?: CardGroupControlsPlacement;
  /** Whether mouse wheel scrolling advances slides when hovered (default `true`). */
  enableWheelScroll?: boolean;
  /** Whether mouse drag-to-scroll is enabled in carousel mode (default `true`). */
  dragFree?: boolean;
  /** Carousel options override. */
  opts?: CarouselOptions;
  /** Number of slides/cards to advance when clicking next/previous controls. Defaults to `1`. */
  slideStep?: number;
  /** Callback fired in carousel mode when overflow state changes. */
  onOverflowChange?: (isOverflowing: boolean) => void;
  /** Whether to show a "Show more" / "Show less" button in the header when items overflow. */
  expandable?: boolean;
  /** Fallback CSS class for virtualized offscreen carousel items before measurement. */
  itemFallbackClassName?: string;
  /** Custom class for header. */
  headerClassName?: string;
  /** Custom class for scrollable carousel viewport. */
  viewportClassName?: string;
  /** Custom class for content / track. */
  contentClassName?: string;
  /** Custom class for scroll controls. */
  controlsClassName?: string;
  /** Child elements (cards). */
  children?: React.ReactNode;
}

function resolveGapClass(gap: CardGroupGap | undefined): string {
  switch (gap) {
    case "none":
      return "gap-0";
    case "xs":
      return "gap-1.5";
    case "s":
    case "sm":
      return "gap-2";
    case "l":
    case "lg":
      return "gap-6";
    case "xl":
      return "gap-8";
    case "m":
    case "md":
    case undefined:
      return "gap-4";
    default:
      return gap;
  }
}

function resolveGridGapToken(
  gap: CardGroupGap | undefined,
): "none" | "xs" | "s" | "m" | "l" | "xl" | undefined {
  switch (gap) {
    case "none":
      return "none";
    case "xs":
      return "xs";
    case "s":
    case "sm":
      return "s";
    case "l":
    case "lg":
      return "l";
    case "xl":
      return "xl";
    case "m":
    case "md":
    case undefined:
      return "m";
    default:
      return undefined;
  }
}

function chunkChildren(
  children: React.ReactNode[],
  size: number,
): React.ReactNode[][] {
  if (size <= 1) return children.map((c) => [c]);
  const chunks: React.ReactNode[][] = [];
  for (let i = 0; i < children.length; i += size) {
    chunks.push(children.slice(i, i + size));
  }
  return chunks;
}

export interface CardGroupControlsProps {
  orientation: CardGroupOrientation;
  className?: string;
  isFloating?: boolean;
}

function CardGroupControls({
  orientation,
  className,
  isFloating = false,
}: CardGroupControlsProps) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();

  if (!canScrollPrev && !canScrollNext) {
    return null;
  }

  const isHorizontal = orientation === "horizontal";
  const PrevIcon = isHorizontal ? IconChevronLeft : IconChevronUp;
  const NextIcon = isHorizontal ? IconChevronRight : IconChevronDown;

  if (isFloating) {
    return (
      <>
        {canScrollPrev && (
          <div
            className={cn(
              "pointer-events-none absolute z-50",
              isHorizontal
                ? "start-2 top-1/2 -translate-y-1/2"
                : "top-2 start-1/2 -translate-x-1/2",
            )}
          >
            <Button
              type="button"
              variant="ghost"
              size="s"
              iconOnly
              effect="frost"
              onClick={scrollPrev}
              aria-label="Scroll previous"
              className={cn("size-9 pointer-events-auto shadow-lg", className)}
            >
              <PrevIcon className="size-4.5 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        )}

        {canScrollNext && (
          <div
            className={cn(
              "pointer-events-none absolute z-50",
              isHorizontal
                ? "end-2 top-1/2 -translate-y-1/2"
                : "bottom-2 start-1/2 -translate-x-1/2",
            )}
          >
            <Button
              type="button"
              variant="ghost"
              size="s"
              iconOnly
              effect="frost"
              onClick={scrollNext}
              aria-label="Scroll next"
              className={cn("size-9 pointer-events-auto shadow-lg", className)}
            >
              <NextIcon className="size-4.5 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        )}
      </>
    );
  }

  return (
    <div
      className={cn(
        "gap-1.5 flex shrink-0 items-center select-none",
        className,
      )}
    >
      <Button
        type="button"
        variant="outline"
        size="s"
        iconOnly
        effect="frost"
        disabled={!canScrollPrev}
        onClick={scrollPrev}
        aria-label="Scroll previous"
        className="size-8"
      >
        <PrevIcon className="size-4 shrink-0" aria-hidden="true" />
      </Button>

      <Button
        type="button"
        variant="outline"
        size="s"
        iconOnly
        effect="frost"
        disabled={!canScrollNext}
        onClick={scrollNext}
        aria-label="Scroll next"
        className="size-8"
      >
        <NextIcon className="size-4 shrink-0" aria-hidden="true" />
      </Button>
    </div>
  );
}

export interface CardGroupHeaderProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  titlePosition: CardGroupTitlePosition;
  orientation: CardGroupOrientation;
  showControls: boolean;
  expandable: boolean;
  isOverflowing: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  className?: string;
  controlsClassName?: string;
}

function CardGroupHeader({
  title,
  subtitle,
  titlePosition,
  orientation,
  showControls,
  expandable,
  isOverflowing,
  isExpanded,
  onToggleExpand,
  className,
  controlsClassName,
}: CardGroupHeaderProps) {
  const showExpandBtn = expandable && (isOverflowing || isExpanded);

  if (!title && !subtitle && !showControls && !showExpandBtn) {
    return null;
  }

  const controlsNode = showControls ? (
    <CardGroupControls
      orientation={orientation}
      className={controlsClassName}
    />
  ) : null;

  const expandBtnNode = showExpandBtn ? (
    <Button
      type="button"
      variant="outline"
      size="xs"
      effect="frost"
      onClick={onToggleExpand}
      className="gap-1.5 text-xs"
    >
      <IconLayoutGrid className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{isExpanded ? "Show less" : "Show more"}</span>
    </Button>
  ) : null;

  const actionNodes =
    controlsNode || expandBtnNode ? (
      <div className="gap-2 flex shrink-0 items-center">
        {expandBtnNode}
        {controlsNode}
      </div>
    ) : null;

  const titleNode =
    title || subtitle ? (
      <div className="min-w-0 gap-0.5 flex flex-col">
        {title && (
          <h2 className="text-lg font-bold tracking-tight truncate font-heading text-(--foreground)">
            {title}
          </h2>
        )}
        {subtitle && (
          <Text as="p" size="s" variant="dim" className="truncate">
            {subtitle}
          </Text>
        )}
      </div>
    ) : null;

  return (
    <div
      className={cn(
        "mb-3 gap-4 flex items-center justify-between select-none",
        className,
      )}
    >
      {titlePosition === "end" ? (
        <>
          {actionNodes ?? <div />}
          {titleNode}
        </>
      ) : (
        <>
          {titleNode ?? <div />}
          {actionNodes}
        </>
      )}
    </div>
  );
}

function CardGroupInteractionListener({
  enableWheelScroll,
  dragFree,
  orientation,
}: {
  enableWheelScroll: boolean;
  dragFree: boolean;
  orientation: CardGroupOrientation;
}) {
  const { viewportRef, scrollPrev, scrollNext } = useCarousel();
  const lastWheelRef = React.useRef(0);

  React.useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      if (!enableWheelScroll) return;
      const isHorizontal = orientation === "horizontal";
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

      if (isHorizontal && Math.abs(e.deltaX) > 4) {
        return;
      }
      if (!isHorizontal && Math.abs(e.deltaY) > 4 && e.shiftKey) {
        return;
      }

      if (Math.abs(delta) > 15 && (e.shiftKey || !isHorizontal)) {
        e.preventDefault();
        const now = Date.now();
        if (now - lastWheelRef.current < 160) return;
        lastWheelRef.current = now;

        if (delta > 0) scrollNext();
        else scrollPrev();
      }
    };

    let isDragging = false;
    let startPos = 0;
    let startScroll = 0;
    let hasMoved = false;

    const onPointerDown = (e: PointerEvent) => {
      if (!dragFree || orientation !== "horizontal" || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("button, a, input, select, textarea, [role='button']")
      )
        return;
      isDragging = true;
      hasMoved = false;
      startPos = e.clientX;
      startScroll = viewport.scrollLeft;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startPos;
      if (Math.abs(dx) > 4) hasMoved = true;
      if (hasMoved) {
        viewport.scrollLeft = startScroll - dx;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    if (dragFree) {
      viewport.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      viewport.removeEventListener("wheel", handleWheel);
      viewport.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [
    viewportRef,
    enableWheelScroll,
    dragFree,
    orientation,
    scrollPrev,
    scrollNext,
  ]);

  return null;
}

/**
 * Universal card group container supporting both responsive CSS Grid and smooth Carousel modes,
 * with optional header, floating/header scroll controls, wheel/drag scrolling, and expandable grid toggle.
 */
export function CardGroup({
  title,
  subtitle,
  titlePosition = "start",
  orientation = "horizontal",
  rowCount,
  columnCount,
  minColumnWidth = "10rem",
  grid,
  layout,
  variant = "none",
  gap = "m",
  controlsPlacement,
  enableWheelScroll = true,
  dragFree = true,
  opts,
  slideStep,
  onOverflowChange,
  expandable = false,
  itemFallbackClassName = "w-40 aspect-[2/3]",
  className,
  headerClassName,
  viewportClassName,
  contentClassName,
  controlsClassName,
  children,
  ...props
}: CardGroupProps) {
  const isHorizontal = orientation === "horizontal";
  const gapClass = resolveGapClass(gap);
  const gridGapToken = resolveGridGapToken(gap);

  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isOverflowing, setIsOverflowing] = React.useState(false);
  const [api, setApi] = React.useState<CarouselApi>();

  const isGrid =
    Boolean(columnCount) ||
    grid === true ||
    layout === "grid" ||
    (expandable && isExpanded);

  const childArray = React.useMemo(
    () => React.Children.toArray(children),
    [children],
  );

  const effectiveChildren = React.useMemo(() => {
    if (rowCount && columnCount) {
      return childArray.slice(0, rowCount * columnCount);
    }
    return childArray;
  }, [childArray, rowCount, columnCount]);

  const effectiveControlsPlacement: CardGroupControlsPlacement =
    controlsPlacement ?? "floating";
  const chunkSize = Math.max(1, rowCount ?? 1);
  const slides = React.useMemo(
    () => chunkChildren(effectiveChildren, chunkSize),
    [effectiveChildren, chunkSize],
  );
  const resolvedOpts = React.useMemo(() => {
    if (slideStep === undefined) return opts;
    return { ...opts, slidesToScroll: slideStep };
  }, [opts, slideStep]);

  React.useEffect(() => {
    if (isGrid || !api) return;

    const updateOverflow = () => {
      const overflowing = api.canScrollPrev() || api.canScrollNext();
      if (expandable) {
        setIsOverflowing(overflowing);
      }
      onOverflowChange?.(overflowing);
    };

    updateOverflow();
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateOverflow)
        : null;
    if (observer && typeof document !== "undefined") {
      window.addEventListener("resize", updateOverflow);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateOverflow);
    };
  }, [api, isGrid, expandable, onOverflowChange, slides.length]);

  const wrapWithContainer = (content: React.ReactNode) => {
    if (variant === "card") {
      return (
        <Card
          variant="default"
          size="m"
          className={cn("w-full", className)}
          {...props}
        >
          {content}
        </Card>
      );
    }
    return (
      <section className={cn("w-full", className)} {...props}>
        {content}
      </section>
    );
  };

  if (isGrid) {
    const hasCustomCols = Boolean(contentClassName?.includes("grid-cols"));
    const gridContent = (
      <div className="relative w-full">
        <CardGroupHeader
          title={title}
          subtitle={subtitle}
          titlePosition={titlePosition}
          orientation={orientation}
          showControls={false}
          expandable={expandable}
          isOverflowing={isOverflowing}
          isExpanded={isExpanded}
          onToggleExpand={() => setIsExpanded((prev) => !prev)}
          className={headerClassName}
          controlsClassName={controlsClassName}
        />

        {hasCustomCols ? (
          <div
            className={cn(
              "grid w-full",
              !gridGapToken && gapClass,
              gridGapToken && gapClass,
              contentClassName,
              "[&>*]:w-full [&>*]:max-w-none",
            )}
          >
            {effectiveChildren.map((child, idx) => (
              <div key={idx} className="min-w-0 w-full">
                {child}
              </div>
            ))}
          </div>
        ) : (
          <Grid
            mode={columnCount ? "fixed" : "auto-fill"}
            columns={
              columnCount
                ? (Math.min(12, Math.max(1, columnCount)) as
                    1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12)
                : undefined
            }
            minColumnWidth={columnCount ? undefined : minColumnWidth}
            gap={gridGapToken ?? "m"}
            className={cn(
              !gridGapToken && gapClass,
              contentClassName,
              "[&>*]:w-full [&>*]:max-w-none",
            )}
          >
            {effectiveChildren.map((child, idx) => (
              <div key={idx} className="min-w-0 w-full">
                {child}
              </div>
            ))}
          </Grid>
        )}
      </div>
    );

    return wrapWithContainer(gridContent);
  }

  const carouselContent = (
    <Carousel
      orientation={orientation}
      opts={resolvedOpts}
      setApi={setApi}
      className="relative w-full"
    >
      <CardGroupInteractionListener
        enableWheelScroll={enableWheelScroll}
        dragFree={dragFree}
        orientation={orientation}
      />

      <CardGroupHeader
        title={title}
        subtitle={subtitle}
        titlePosition={titlePosition}
        orientation={orientation}
        showControls={effectiveControlsPlacement === "header"}
        expandable={expandable}
        isOverflowing={isOverflowing}
        isExpanded={isExpanded}
        onToggleExpand={() => setIsExpanded((prev) => !prev)}
        className={headerClassName}
        controlsClassName={controlsClassName}
      />

      <div className="relative w-full">
        <CarouselContent
          viewportClassName={viewportClassName}
          className={cn(gapClass, !isHorizontal && "h-auto", contentClassName)}
        >
          {slides.map((slideChunk, slideIdx) => (
            <CarouselItem
              key={slideIdx}
              className={cn(
                "shrink-0 grow-0",
                isHorizontal ? "basis-auto" : "w-full basis-auto",
              )}
            >
              {chunkSize > 1 ? (
                <div
                  className={cn(
                    "flex",
                    isHorizontal ? "flex-col" : "w-full flex-row",
                    gapClass,
                  )}
                >
                  {slideChunk.map((child, itemIdx) => (
                    <div
                      key={itemIdx}
                      className={cn(
                        isHorizontal ? "shrink-0" : "min-w-0 flex-1",
                        !child && itemFallbackClassName,
                      )}
                    >
                      {child}
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className={cn(
                    isHorizontal ? "shrink-0" : "w-full",
                    !slideChunk[0] && itemFallbackClassName,
                  )}
                >
                  {slideChunk[0]}
                </div>
              )}
            </CarouselItem>
          ))}
        </CarouselContent>

        {effectiveControlsPlacement === "floating" && (
          <CardGroupControls
            orientation={orientation}
            isFloating
            className={controlsClassName}
          />
        )}
      </div>
    </Carousel>
  );

  return wrapWithContainer(carouselContent);
}

CardGroup.Controls = CardGroupControls;
CardGroup.Header = CardGroupHeader;
