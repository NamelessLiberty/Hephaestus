/**
 * Detects whether the current browser environment supports touch input.
 *
 * @returns `true` if touch input is supported, otherwise `false`.
 */
export function detectTouchSupport(): boolean {
  if (typeof window === "undefined") return false;
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer: coarse)").matches
  );
}
