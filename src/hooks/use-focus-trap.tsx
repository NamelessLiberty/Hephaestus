"use client"

import * as React from "react"

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
  "[contenteditable='true']",
].join(",")

export function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return []
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true" && el.offsetParent !== null
  )
}

export interface UseFocusTrapOptions {
  /** Whether the trap is currently active. */
  active: boolean
  /** Ref to the container element that traps focus. */
  containerRef: React.RefObject<HTMLElement | null>
  /** Restore focus to the previously focused element on deactivation. Defaults to `true`. */
  restoreFocus?: boolean
  /** Optional element to receive initial focus when activated. */
  initialFocusRef?: React.RefObject<HTMLElement | null>
}

/**
 * WCAG 2.1 / WAI-ARIA APG focus trap with automatic focus restoration on close.
 */
export function useFocusTrap({ active, containerRef, restoreFocus = true, initialFocusRef }: UseFocusTrapOptions): void {
  const previousFocusRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    if (!active || typeof document === "undefined") return

    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const focusTimer = requestAnimationFrame(() => {
      const container = containerRef.current
      if (!container) return
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus()
        return
      }
      if (container.contains(document.activeElement)) return
      const focusable = getFocusableElements(container)
      if (focusable[0]) {
        focusable[0].focus()
      } else {
        container.setAttribute("tabindex", "-1")
        container.focus()
      }
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return
      const container = containerRef.current
      if (!container) return

      const focusable = getFocusableElements(container)
      if (focusable.length === 0) {
        event.preventDefault()
        container.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeEl = document.activeElement

      if (event.shiftKey) {
        if (!container.contains(activeEl) || activeEl === first) {
          event.preventDefault()
          last?.focus()
        }
      } else if (!container.contains(activeEl) || activeEl === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown, true)
    return () => {
      cancelAnimationFrame(focusTimer)
      document.removeEventListener("keydown", handleKeyDown, true)
      if (restoreFocus && previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus()
      }
    }
  }, [active, containerRef, initialFocusRef, restoreFocus])
}
