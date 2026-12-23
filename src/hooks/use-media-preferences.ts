"use client"

import * as React from "react"

export interface MediaPreferences {
  reducedMotion: boolean
  reducedTransparency: boolean
  moreContrast: boolean
  coarsePointer: boolean
}

function readMatch(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false
  return window.matchMedia(query).matches
}

/**
 * Subscribes to OS accessibility and input preferences:
 * reduced motion, reduced transparency, increased contrast, and coarse pointer.
 */
export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = React.useState<MediaPreferences>(() => ({
    reducedMotion: readMatch("(prefers-reduced-motion: reduce)"),
    reducedTransparency: readMatch("(prefers-reduced-transparency: reduce)"),
    moreContrast: readMatch("(prefers-contrast: more)"),
    coarsePointer: readMatch("(pointer: coarse)"),
  }))

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return

    const queries = {
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)"),
      reducedTransparency: window.matchMedia("(prefers-reduced-transparency: reduce)"),
      moreContrast: window.matchMedia("(prefers-contrast: more)"),
      coarsePointer: window.matchMedia("(pointer: coarse)"),
    }

    const update = () => {
      setPrefs({
        reducedMotion: queries.reducedMotion.matches,
        reducedTransparency: queries.reducedTransparency.matches,
        moreContrast: queries.moreContrast.matches,
        coarsePointer: queries.coarsePointer.matches,
      })
    }

    update()
    const list = Object.values(queries)
    for (const mq of list) {
      mq.addEventListener("change", update)
    }
    return () => {
      for (const mq of list) {
        mq.removeEventListener("change", update)
      }
    }
  }, [])

  return prefs
}
