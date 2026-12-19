"use client";

import type {
  DragEvent,
  MouseEvent as ReactMouseEvent,
  WheelEvent,
} from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { UseDragScrollOptions, UseDragScrollReturn } from "../types";

export type { UseDragScrollOptions, UseDragScrollReturn } from "../types";

const DEFAULT_DRAG_SPEED = 1.2;
const DRAG_THRESHOLD_PX = 3;
const CLICK_SUPPRESS_DELAY_MS = 80;

/**
 * Provides smooth mouse drag-to-scroll and mouse wheel horizontal scrolling
 * for horizontally scrollable containers on desktop.
 *
 * @param options - Optional `enableWheel` toggle and drag `speed` multiplier.
 * @returns Container `ref`, `isDragging` state, and `events` handlers to spread onto the container.
 *
 * @example
 * ```tsx
 * const { ref, isDragging, events } = useDragScroll({ enableWheel: true, speed: 1.2 })
 * return (
 *   <div ref={ref} {...events} className={isDragging ? "cursor-grabbing" : "cursor-grab"}>
 *     ...
 *   </div>
 * )
 * ```
 */
export function useDragScroll<T extends HTMLElement = HTMLDivElement>(
  options: UseDragScrollOptions = {},
): UseDragScrollReturn<T> {
  const { enableWheel = true, speed = DEFAULT_DRAG_SPEED } = options;
  const ref = useRef<T | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);
  const clickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const onMouseDown = useCallback((e: ReactMouseEvent) => {
    // Only handle primary (left) mouse button click
    if (e.button !== 0 || !ref.current) return;
    if (clickResetTimerRef.current !== null) {
      clearTimeout(clickResetTimerRef.current);
      clickResetTimerRef.current = null;
    }
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.pageX;
    scrollLeftRef.current = ref.current.scrollLeft;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !ref.current) return;
      const deltaX = e.pageX - startXRef.current;
      if (Math.abs(deltaX) > DRAG_THRESHOLD_PX) {
        hasMovedRef.current = true;
        setIsDragging(true);
        document.body.style.userSelect = "none";
        document.body.style.cursor = "grabbing";
      }
      ref.current.scrollLeft = scrollLeftRef.current - deltaX * speed;
    };

    const handleMouseUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      clickResetTimerRef.current = setTimeout(() => {
        hasMovedRef.current = false;
        clickResetTimerRef.current = null;
      }, CLICK_SUPPRESS_DELAY_MS);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      if (clickResetTimerRef.current !== null) {
        clearTimeout(clickResetTimerRef.current);
        clickResetTimerRef.current = null;
      }
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
  }, [speed]);

  const onWheel = useCallback(
    (e: WheelEvent) => {
      if (!enableWheel || !ref.current) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        ref.current.scrollLeft += e.deltaY;
      }
    },
    [enableWheel],
  );

  const onClickCapture = useCallback((e: ReactMouseEvent) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  const onDragStart = useCallback((e: DragEvent) => {
    e.preventDefault();
  }, []);

  return {
    ref,
    isDragging,
    events: {
      onMouseDown,
      onWheel,
      onClickCapture,
      onDragStart,
    },
  };
}
