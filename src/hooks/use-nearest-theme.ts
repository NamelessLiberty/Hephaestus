"use client";

/**
 * Resolves the active theme (`"light"`, `"dark"`, or `"amoled"`) from the nearest
 * `[data-theme]` ancestor of `element`, any `[data-theme]` element in the document,
 * or `document.documentElement` class names (`next-themes`), so portals mounted on
 * `document.body` inherit scoped theme tokens.
 */
export function getNearestTheme(
  element?: HTMLElement | null,
): string | undefined {
  if (typeof document === "undefined") {
    return undefined;
  }
  const themedNode =
    element?.closest<HTMLElement>("[data-theme]") ??
    document.querySelector<HTMLElement>("[data-theme]");
  const dataTheme = themedNode?.getAttribute("data-theme");
  if (dataTheme !== null && dataTheme !== undefined && dataTheme !== "") {
    return dataTheme;
  }

  const rootClasses = document.documentElement.classList;
  if (rootClasses.contains("light")) return "light";
  if (rootClasses.contains("amoled")) return "amoled";
  if (rootClasses.contains("dark")) return "dark";
  return undefined;
}
