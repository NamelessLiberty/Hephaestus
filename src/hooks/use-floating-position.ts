"use client"

import * as React from "react"

export type FloatingSide = "top" | "bottom" | "left" | "right" | "start" | "end"
export type FloatingAlign = "start" | "center" | "end"

export interface FloatingCoords {
  top: number
  left: number
  resolvedSide: "top" | "bottom" | "left" | "right"
  transformOrigin: string
  minWidth?: number
}

const DEFAULT_OFFSET_PX = 6
const VIEWPORT_PADDING = 8
const HALF = 2

export function resolvePhysicalSide(side: FloatingSide, isRtl: boolean): "top" | "bottom" | "left" | "right" {
  if (side === "start") return isRtl ? "right" : "left"
  if (side === "end") return isRtl ? "left" : "right"
  return side
}

export function computeFloatingCoords(
  trigger: HTMLElement,
  content: HTMLElement,
  side: FloatingSide,
  align: FloatingAlign,
  offset: number
): FloatingCoords {
  const tRect = trigger.getBoundingClientRect()
  const cWidth = content.offsetWidth || content.getBoundingClientRect().width
  const cHeight = content.offsetHeight || content.getBoundingClientRect().height
  const isRtl = getComputedStyle(trigger).direction === "rtl"

  let resolvedSide = resolvePhysicalSide(side, isRtl)
  let top: number
  let left: number

  if (resolvedSide === "top" || resolvedSide === "bottom") {
    top = resolvedSide === "bottom" ? tRect.bottom + offset : tRect.top - cHeight - offset
    if (resolvedSide === "bottom" && top + cHeight > window.innerHeight - VIEWPORT_PADDING) {
      top = Math.max(VIEWPORT_PADDING, tRect.top - cHeight - offset)
      resolvedSide = "top"
    } else if (resolvedSide === "top" && top < VIEWPORT_PADDING) {
      top = Math.min(window.innerHeight - cHeight - VIEWPORT_PADDING, tRect.bottom + offset)
      resolvedSide = "bottom"
    }

    if (align === "center") {
      left = tRect.left + (tRect.width - cWidth) / HALF
    } else if ((align === "end" && !isRtl) || (align === "start" && isRtl)) {
      left = tRect.right - cWidth
    } else {
      left = tRect.left
    }
  } else {
    left = resolvedSide === "right" ? tRect.right + offset : tRect.left - cWidth - offset
    if (resolvedSide === "right" && left + cWidth > window.innerWidth - VIEWPORT_PADDING) {
      left = Math.max(VIEWPORT_PADDING, tRect.left - cWidth - offset)
      resolvedSide = "left"
    } else if (resolvedSide === "left" && left < VIEWPORT_PADDING) {
      left = Math.min(window.innerWidth - cWidth - VIEWPORT_PADDING, tRect.right + offset)
      resolvedSide = "right"
    }

    if (align === "center") {
      top = tRect.top + (tRect.height - cHeight) / HALF
    } else if (align === "end") {
      top = tRect.bottom - cHeight
    } else {
      top = tRect.top
    }
  }

  const clampedTop = Math.max(VIEWPORT_PADDING, Math.min(top, window.innerHeight - cHeight - VIEWPORT_PADDING))
  const clampedLeft = Math.max(VIEWPORT_PADDING, Math.min(left, window.innerWidth - cWidth - VIEWPORT_PADDING))

  const originX =
    resolvedSide === "right" ? "0%" : resolvedSide === "left" ? "100%" : align === "center" ? "50%" : (align === "end" && !isRtl) || (align === "start" && isRtl) ? "100%" : "0%"
  const originY = resolvedSide === "bottom" ? "0%" : resolvedSide === "top" ? "100%" : align === "center" ? "50%" : align === "end" ? "100%" : "0%"

  return {
    top: clampedTop,
    left: clampedLeft,
    resolvedSide,
    transformOrigin: `${originX} ${originY}`,
    minWidth: tRect.width,
  }
}

export function useFloatingPosition({
  open,
  triggerRef,
  contentRef,
  side = "bottom",
  align = "start",
  offset = DEFAULT_OFFSET_PX,
}: {
  open: boolean
  triggerRef: React.RefObject<HTMLElement | null>
  contentRef: React.RefObject<HTMLElement | null>
  side?: FloatingSide
  align?: FloatingAlign
  offset?: number
}) {
  const [coords, setCoords] = React.useState<FloatingCoords | null>(null)

  React.useLayoutEffect(() => {
    if (!open) {
      setCoords(null)
      return
    }
    const update = () => {
      if (triggerRef.current && contentRef.current) {
        setCoords(computeFloatingCoords(triggerRef.current, contentRef.current, side, align, offset))
      }
    }
    update()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null
    if (ro) {
      if (triggerRef.current) ro.observe(triggerRef.current)
      if (contentRef.current) ro.observe(contentRef.current)
    }
    window.addEventListener("resize", update)
    window.addEventListener("scroll", update, true)
    return () => {
      ro?.disconnect()
      window.removeEventListener("resize", update)
      window.removeEventListener("scroll", update, true)
    }
  }, [open, side, align, offset, triggerRef, contentRef])

  return coords
}
