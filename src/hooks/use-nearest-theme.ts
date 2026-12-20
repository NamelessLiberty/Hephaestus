"use client"

import * as React from "react"

/**
 * Resolves the active theme (`"light"`, `"dark"`, or `"amoled"`) from the nearest
 * `[data-theme]` ancestor of `element`, any `[data-theme]` element in the document,
 * or `document.documentElement` class names (`next-themes`), so portals mounted on
 * `document.body` inherit scoped theme tokens.
 */
export function getNearestTheme(element?: HTMLElement | null): string | undefined {
  if (typeof document === "undefined") {
    return undefined
  }
  const themedNode = element?.closest<HTMLElement>("[data-theme]") ?? document.querySelector<HTMLElement>("[data-theme]")
  const dataTheme = themedNode?.getAttribute("data-theme")
  if (dataTheme !== null && dataTheme !== undefined && dataTheme !== "") {
    return dataTheme
  }

  const rootClasses = document.documentElement.classList
  if (rootClasses.contains("light")) return "light"
  if (rootClasses.contains("amoled")) return "amoled"
  if (rootClasses.contains("dark")) return "dark"
  return undefined
}

/**
 * Reactive version of {@link getNearestTheme} that updates when `data-theme` or `class`
 * changes on `document.documentElement` or the nearest `[data-theme]` ancestor.
 */
export function useNearestTheme(element?: HTMLElement | null): string | undefined {
  const [theme, setTheme] = React.useState<string | undefined>(() => getNearestTheme(element))

  React.useEffect(() => {
    const sync = () => {
      setTheme(getNearestTheme(element))
    }
    sync()
    if (typeof MutationObserver === "undefined") {
      return
    }
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] })
    const themedAncestor = element?.closest<HTMLElement>("[data-theme]")
    if (themedAncestor && themedAncestor !== document.documentElement) {
      observer.observe(themedAncestor, { attributes: true, attributeFilter: ["data-theme", "class"] })
    }
    return () => observer.disconnect()
  }, [element])

  return theme
}
