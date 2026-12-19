"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * Scroll axis supported by {@link ScrollContainer}.
 */
export type ScrollContainerOrientation = "vertical" | "horizontal";

/**
 * Props for {@link ScrollContainer}.
 */
export interface ScrollContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Maximum number of direct child items visible at once before scrolling.
   * Dynamically measures the first `limit` children plus container gap.
   */
  limit?: number;
  /**
   * Controls whether a custom thin scrollbar is shown (`true`) or hidden (`false`).
   * Defaults to `true`.
   */
  scrollbar?: boolean;
  /** Scroll direction for overflow and `limit` measurement. Defaults to `"vertical"`. */
  orientation?: ScrollContainerOrientation;
  /** Optional class names applied to the inner flex list container. */
  contentClassName?: string;
  /** Disables overflow clipping and `limit` sizing while keeping children mounted. */
  disabled?: boolean;
  /** Enables click-and-drag scrolling with the left mouse button. Defaults to `false`. */
  dragScroll?: boolean;
  /** Child items rendered inside the scrollable container. */
  children?: React.ReactNode;
  /** Ref forwarded to the scrollable container `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

function measureLimitSize(
  contentEl: HTMLElement,
  limit: number,
  orientation: ScrollContainerOrientation,
): number | undefined {
  const items = Array.from(contentEl.children) as HTMLElement[];
  if (items.length <= limit) {
    return undefined;
  }

  const computed = window.getComputedStyle(contentEl);
  const gapValue =
    orientation === "vertical"
      ? parseFloat(computed.rowGap || computed.gap || "0")
      : parseFloat(computed.columnGap || computed.gap || "0");
  const gap = Number.isNaN(gapValue) ? 0 : gapValue;

  let total = 0;
  for (let i = 0; i < limit; i++) {
    const item = items[i];
    if (!item) continue;
    total += orientation === "vertical" ? item.offsetHeight : item.offsetWidth;
    if (i < limit - 1) total += gap;
  }

  return total > 0 ? total : undefined;
}

const DRAG_SCROLL_THRESHOLD = 4;

function mergeRefs<T>(
  internalRef: React.MutableRefObject<T | null>,
  externalRef?: React.Ref<T>,
) {
  return (node: T | null) => {
    internalRef.current = node;
    if (typeof externalRef === "function") {
      externalRef(node);
    } else if (externalRef && "current" in externalRef) {
      (externalRef as React.MutableRefObject<T | null>).current = node;
    }
  };
}

function useDragScroll(
  containerRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
  orientation: ScrollContainerOrientation,
) {
  const [isDragging, setIsDragging] = React.useState(false);
  const dragStateRef = React.useRef({
    active: false,
    moved: false,
    startPos: 0,
    startScroll: 0,
  });

  const handleMouseDown = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enabled || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT|OPTION)$/.test(target.tagName))
        return;
      const el = containerRef.current;
      if (!el) return;
      e.preventDefault();
      dragStateRef.current = {
        active: true,
        moved: false,
        startPos: orientation === "horizontal" ? e.clientX : e.clientY,
        startScroll:
          orientation === "horizontal" ? el.scrollLeft : el.scrollTop,
      };
      setIsDragging(true);
    },
    [containerRef, enabled, orientation],
  );

  React.useEffect(() => {
    if (!enabled) return undefined;

    const handleMouseMove = (e: MouseEvent) => {
      const state = dragStateRef.current;
      const el = containerRef.current;
      if (!state.active || !el) return;
      const currentPos = orientation === "horizontal" ? e.clientX : e.clientY;
      const delta = currentPos - state.startPos;
      if (!state.moved && Math.abs(delta) > DRAG_SCROLL_THRESHOLD) {
        state.moved = true;
      }
      if (state.moved) {
        if (orientation === "horizontal") {
          el.scrollLeft = state.startScroll - delta;
        } else {
          el.scrollTop = state.startScroll - delta;
        }
      }
    };

    const handleMouseUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDragging(false);
      setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("blur", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("blur", handleMouseUp);
    };
  }, [containerRef, enabled, orientation]);

  const handleClickCapture = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (dragStateRef.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        dragStateRef.current.moved = false;
      }
    },
    [],
  );

  return { isDragging, handleMouseDown, handleClickCapture };
}

/**
 * Scrollable list container with dynamic item-count `limit` and toggleable
 * custom scrollbar visibility.
 *
 * @example
 * ```tsx
 * <ScrollContainer limit={3} scrollbar={false} contentClassName="gap-2">
 *   {items.map((item) => <Card key={item.id} />)}
 * </ScrollContainer>
 * ```
 */
export function ScrollContainer({
  className,
  contentClassName,
  limit,
  scrollbar = true,
  orientation = "vertical",
  disabled = false,
  dragScroll = false,
  children,
  style,
  ref,
  onMouseDown,
  onClickCapture,
  onDragStart,
  ...props
}: ScrollContainerProps) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const [maxSize, setMaxSize] = React.useState<number | undefined>(undefined);

  const setMergedRef = React.useCallback(
    (node: HTMLDivElement | null) => mergeRefs(internalRef, ref)(node),
    [ref],
  );

  const { isDragging, handleMouseDown, handleClickCapture } = useDragScroll(
    internalRef,
    dragScroll && !disabled,
    orientation,
  );

  const syncLimit = React.useCallback(() => {
    const contentEl = contentRef.current;
    if (disabled || !contentEl || !limit || limit <= 0) {
      setMaxSize(undefined);
      return;
    }
    setMaxSize(measureLimitSize(contentEl, limit, orientation));
  }, [disabled, limit, orientation]);

  React.useLayoutEffect(() => {
    syncLimit();
  }, [children, syncLimit]);

  React.useEffect(() => {
    const contentEl = contentRef.current;
    if (!contentEl || typeof ResizeObserver === "undefined") {
      return undefined;
    }

    const observer = new ResizeObserver(() => {
      syncLimit();
    });
    observer.observe(contentEl);
    return () => observer.disconnect();
  }, [syncLimit]);

  const limitStyle: React.CSSProperties =
    maxSize !== undefined
      ? orientation === "vertical"
        ? { maxHeight: `${maxSize}px` }
        : { maxWidth: `${maxSize}px` }
      : {};

  return (
    <div
      ref={setMergedRef}
      data-slot="scroll-container"
      data-orientation={orientation}
      onMouseDown={(e) => {
        handleMouseDown(e);
        onMouseDown?.(e);
      }}
      onClickCapture={(e) => {
        handleClickCapture(e);
        onClickCapture?.(e);
      }}
      onDragStart={(e) => {
        if (dragScroll && !disabled) e.preventDefault();
        onDragStart?.(e);
      }}
      className={cn(
        "w-full",
        !isDragging && "scroll-smooth",
        disabled
          ? "overflow-visible"
          : orientation === "vertical"
            ? cn(
                "overflow-x-hidden overflow-y-auto",
                !isDragging && "snap-y snap-proximity",
              )
            : cn(
                "overflow-x-auto overflow-y-hidden",
                !isDragging && "snap-x snap-proximity",
              ),
        dragScroll &&
          !disabled &&
          (isDragging ? "cursor-grabbing select-none" : "cursor-grab"),
        scrollbar && !disabled ? "scrollbar scrollbar-thin" : "no-scrollbar",
        className,
      )}
      style={{ ...limitStyle, ...style }}
      {...props}
    >
      <div
        ref={contentRef}
        data-slot="scroll-container-content"
        className={cn(
          "flex",
          orientation === "vertical" ? "gap-2 flex-col" : "gap-2 flex-row",
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
