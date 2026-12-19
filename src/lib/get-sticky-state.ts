import type { StickyEdge } from "../types";

/**
 * Determines whether an element is currently stuck to the specified viewport edge.
 *
 * @param node - The sticky DOM element.
 * @param edge - The anchored edge (`"top"` or `"bottom"`).
 * @param offset - Offset in pixels from the viewport edge.
 * @returns `true` if the element is currently stuck, otherwise `false`.
 *
 * @example
 * ```ts
 * const stuck = getStickyState(element, "top", 0)
 * ```
 */
export function getStickyState(
  node: HTMLElement,
  edge: StickyEdge,
  offset: number,
): boolean {
  const rect = node.getBoundingClientRect();

  if (edge === "top") {
    return rect.top <= offset && rect.bottom > offset;
  }

  const viewportBottom = window.innerHeight - offset;
  return rect.bottom >= viewportBottom && rect.top < viewportBottom;
}
