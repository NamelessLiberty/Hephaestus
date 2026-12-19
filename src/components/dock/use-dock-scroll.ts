"use client";

import * as React from "react";

const TOP_SCROLL_THRESHOLD_PX = 60;
const TOP_PERCENTAGE_THRESHOLD = 10;
const PERCENTAGE_MULTIPLIER = 100;

/**
 * Tracks scroll position on `main` / `window` and returns `true` when near the top of the page.
 */
export function useDockScrollVisibility(
  enabled: boolean,
  resetKey?: string,
): boolean {
  const [visible, setVisible] = React.useState(true);
  const visibleRef = React.useRef(true);

  React.useEffect(() => {
    if (!enabled) {
      setVisible(true);
      visibleRef.current = true;
      return;
    }

    setVisible(true);
    visibleRef.current = true;
    let lastScrollTop = 0;
    let rafId: number | null = null;

    const computeNextVisibility = (event?: Event) => {
      let scrollTop: number;
      let maxScroll: number;
      const target = event?.target;

      if (
        target instanceof HTMLElement &&
        target !== document.documentElement &&
        target !== document.body
      ) {
        const isMain =
          target.tagName === "MAIN" ||
          target.getAttribute("data-slot") === "sidebar-inset";
        if (!isMain && target.scrollHeight <= window.innerHeight) {
          return;
        }
        scrollTop = target.scrollTop;
        maxScroll = target.scrollHeight - target.clientHeight;
      } else {
        const doc = document.documentElement;
        scrollTop = window.scrollY || doc.scrollTop || 0;
        maxScroll =
          Math.max(doc.scrollHeight, document.body.scrollHeight) -
          (window.innerHeight || doc.clientHeight);
      }

      let nextVisible = visibleRef.current;
      if (maxScroll <= 0 || scrollTop <= TOP_SCROLL_THRESHOLD_PX) {
        nextVisible = true;
      } else {
        const pct = (scrollTop / maxScroll) * PERCENTAGE_MULTIPLIER;
        if (pct <= TOP_PERCENTAGE_THRESHOLD || scrollTop < lastScrollTop) {
          nextVisible = true;
        } else if (scrollTop > lastScrollTop) {
          nextVisible = false;
        }
      }
      lastScrollTop = scrollTop;

      if (visibleRef.current !== nextVisible) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
      }
    };

    const handleScroll = (event: Event) => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(() => computeNextVisibility(event));
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled, resetKey]);

  return visible;
}
