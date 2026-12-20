"use client"

import * as React from "react"

export interface UseScrollSpyOptions {
  /** Scrollable container element ref. */
  containerRef: React.RefObject<HTMLElement | null>
  /** Ordered list of section IDs to observe. */
  sectionIds: readonly string[]
  /** Attribute name used on section elements. Defaults to `"data-section-id"`. */
  attribute?: string
  /** Pixel offset from container top to consider a section active. Defaults to `32`. */
  offset?: number
  /** Whether scroll-spy tracking is enabled. Defaults to `true`. */
  enabled?: boolean
}

const DEFAULT_OFFSET_PX = 32
const BOTTOM_THRESHOLD_PX = 4
const SCROLL_LOCK_MS = 450

/**
 * Tracks the currently visible section inside a scrollable container and
 * provides a smooth `scrollTo(sectionId)` helper (Discord-style settings navigation).
 */
export function useScrollSpy({
  containerRef,
  sectionIds,
  attribute = "data-section-id",
  offset = DEFAULT_OFFSET_PX,
  enabled = true,
}: UseScrollSpyOptions) {
  const [activeId, setActiveId] = React.useState<string>(() => sectionIds[0] ?? "")
  const lockUntilRef = React.useRef(0)

  React.useEffect(() => {
    if (sectionIds.length === 0) {
      setActiveId("")
      return
    }
    setActiveId((prev) => (prev && sectionIds.includes(prev) ? prev : sectionIds[0] ?? ""))
  }, [sectionIds])

  React.useEffect(() => {
    const container = containerRef.current
    if (!enabled || !container || sectionIds.length === 0) return

    let rafId = 0

    const updateActive = () => {
      rafId = 0
      if (Date.now() < lockUntilRef.current) return

      const containerRect = container.getBoundingClientRect()
      const atBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - BOTTOM_THRESHOLD_PX
      if (atBottom) {
        const lastId = sectionIds[sectionIds.length - 1]
        if (lastId) setActiveId(lastId)
        return
      }

      let current = sectionIds[0] ?? ""
      for (const id of sectionIds) {
        const el = container.querySelector<HTMLElement>(`[${attribute}="${CSS.escape(id)}"]`)
        if (!el) continue
        const top = el.getBoundingClientRect().top - containerRect.top
        if (top <= offset) {
          current = id
        } else {
          break
        }
      }
      if (current) setActiveId(current)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateActive)
    }

    updateActive()
    container.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      container.removeEventListener("scroll", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [containerRef, sectionIds, attribute, offset, enabled])

  const scrollTo = React.useCallback(
    (id: string) => {
      const container = containerRef.current
      setActiveId(id)
      if (!container) return
      const el = container.querySelector<HTMLElement>(`[${attribute}="${CSS.escape(id)}"]`)
      if (!el) return
      lockUntilRef.current = Date.now() + SCROLL_LOCK_MS
      const containerRect = container.getBoundingClientRect()
      const elRect = el.getBoundingClientRect()
      const targetTop = container.scrollTop + (elRect.top - containerRect.top)
      container.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" })
    },
    [containerRef, attribute]
  )

  return { activeId, setActiveId, scrollTo }
}
