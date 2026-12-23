"use client"

import * as React from "react"

export type LivePoliteness = "polite" | "assertive"

/**
 * Provides an accessible `aria-live` announcement function and a visually hidden region element.
 * Toggles a hidden zero-width space trick so repeated identical messages are still announced.
 */
export function useLiveAnnouncer() {
  const [politeText, setPoliteText] = React.useState("")
  const [assertiveText, setAssertiveText] = React.useState("")
  const toggleRef = React.useRef(false)

  const announce = React.useCallback((message: string, politeness: LivePoliteness = "polite") => {
    toggleRef.current = !toggleRef.current
    const formatted = toggleRef.current ? message : `${message}\u00A0`
    if (politeness === "assertive") {
      setAssertiveText("")
      requestAnimationFrame(() => setAssertiveText(formatted))
    } else {
      setPoliteText("")
      requestAnimationFrame(() => setPoliteText(formatted))
    }
  }, [])

  const LiveRegion = React.useMemo(
    () =>
      function LiveRegionElement() {
        return (
          <>
            <span role="status" aria-live="polite" aria-atomic="true" data-slot="live-region-polite" className="sr-only">
              {politeText}
            </span>
            <span role="alert" aria-live="assertive" aria-atomic="true" data-slot="live-region-assertive" className="sr-only">
              {assertiveText}
            </span>
          </>
        )
      },
    [politeText, assertiveText]
  )

  return { announce, politeText, assertiveText, LiveRegion }
}
