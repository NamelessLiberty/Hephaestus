"use client";

import { useEffect, useState } from "react";
import { detectTouchSupport } from "../lib/detect-touch";

/**
 * Returns whether the user's device supports touch input.
 *
 * @returns `true` if touch input is supported, otherwise `false`.
 *
 * @example
 * ```tsx
 * const isTouch = useTouch()
 * ```
 */
export function useTouch(): boolean {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(detectTouchSupport());
  }, []);

  return isTouch;
}
