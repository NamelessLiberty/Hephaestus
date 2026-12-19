"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { createSlideData } from "../lib/create-slide-data";
import type { SlidePoint, UseSlideOptions, UseSlideReturn } from "../types";

const SLIDE_STYLE: CSSProperties = {
  userSelect: "none",
  touchAction: "none",
};

/**
 * Tracks pointer slide gestures on an element and reports start, move, and end metrics.
 *
 * @param params - Optional `onStart`, `onMove`, and `onEnd` callbacks.
 * @returns Callback `ref` and `style` to attach to the target element.
 *
 * @example
 * ```tsx
 * const { ref, style } = useSlide({
 *   onEnd: (event) => console.log(event.data.direction),
 * })
 * return <div ref={ref} style={style} />
 * ```
 */
export function useSlide<T extends HTMLElement = HTMLElement>(
  params: UseSlideOptions = {},
): UseSlideReturn<T> {
  const callbacksRef = useRef(params);
  callbacksRef.current = params;

  const elementRef = useRef<T | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const detach = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
  }, []);

  const ref = useCallback(
    (node: T | null) => {
      if (elementRef.current === node) return;

      detach();
      elementRef.current = node;

      if (!node || typeof window === "undefined") return;

      let activePointerId: number | null = null;
      let startPoint: SlidePoint | null = null;

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerId !== activePointerId || !startPoint) return;
        callbacksRef.current.onMove?.({
          data: createSlideData(startPoint, event),
          nativeEvent: event,
        });
      };

      const stopTracking = () => {
        activePointerId = null;
        startPoint = null;
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerEnd);
        window.removeEventListener("pointercancel", handlePointerEnd);
      };

      const handlePointerEnd = (event: PointerEvent) => {
        if (event.pointerId !== activePointerId || !startPoint) return;
        const data = createSlideData(startPoint, event);
        stopTracking();
        callbacksRef.current.onEnd?.({ data, nativeEvent: event });
      };

      const handlePointerDown = (event: PointerEvent) => {
        if (activePointerId !== null) return;
        activePointerId = event.pointerId;
        startPoint = {
          x: event.clientX,
          y: event.clientY,
          time: new Date(),
        };

        callbacksRef.current.onStart?.({
          data: startPoint,
          nativeEvent: event,
        });

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerEnd);
        window.addEventListener("pointercancel", handlePointerEnd);
      };

      node.addEventListener("pointerdown", handlePointerDown);
      cleanupRef.current = () => {
        node.removeEventListener("pointerdown", handlePointerDown);
        stopTracking();
      };
    },
    [detach],
  );

  useEffect(() => detach, [detach]);

  const style = useMemo(() => SLIDE_STYLE, []);

  return { ref, style };
}
