"use client";

import { useMemo, useState } from "react";
import type { UseDragOptions, UseDragReturn } from "../types";
import { useSlide } from "./use-slide";

/**
 * Tracks pointer drag gestures and exposes live drag state and offsets.
 *
 * @param params - Optional drag callbacks and `disabled` flag.
 * @returns Callback `ref`, `style`, `dragging` state, and `dx`/`dy` offsets.
 *
 * @example
 * ```tsx
 * const { ref, style, dragging, dx, dy } = useDrag({
 *   onEnd: (event) => console.log(event.data.dx, event.data.dy),
 * })
 * ```
 */
export function useDrag<T extends HTMLElement = HTMLElement>(
  params: UseDragOptions = {},
): UseDragReturn<T> {
  const { onStart, onMove, onEnd, disabled = false } = params;

  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ dx: 0, dy: 0 });

  const { ref, style: slideStyle } = useSlide<T>({
    onStart: (event) => {
      if (disabled) return;
      setDragging(true);
      setOffset({ dx: 0, dy: 0 });
      onStart?.(event);
    },
    onMove: (event) => {
      if (disabled) return;
      setOffset({ dx: event.data.dx, dy: event.data.dy });
      onMove?.(event);
    },
    onEnd: (event) => {
      if (disabled) return;
      setDragging(false);
      setOffset({ dx: event.data.dx, dy: event.data.dy });
      onEnd?.(event);
    },
  });

  const style = useMemo(
    () => ({
      ...slideStyle,
      cursor: dragging ? "grabbing" : "grab",
    }),
    [slideStyle, dragging],
  );

  return {
    ref,
    style,
    dragging,
    dx: offset.dx,
    dy: offset.dy,
  };
}
