"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getStickyState } from "../lib/get-sticky-state";
import type { UseStickyOptions, UseStickyReturn } from "../types";

/**
 * Applies sticky bottom positioning and tracks whether the element is currently stuck.
 *
 * @param params - Optional `offset` in pixels and `disabled` flag.
 * @returns Callback `ref`, `style`, and `isSticky` state.
 *
 * @example
 * ```tsx
 * const { ref, style, isSticky } = useStickyBottom({ offset: 16 })
 * return <footer ref={ref} style={style}>{isSticky ? "Stuck" : "Normal"}</footer>
 * ```
 */
export function useStickyBottom<T extends HTMLElement = HTMLElement>(
  params: UseStickyOptions = {},
): UseStickyReturn<T> {
  const { offset = 0, disabled = false } = params;
  const [isSticky, setIsSticky] = useState(false);
  const nodeRef = useRef<T | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const detach = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
  }, []);

  const attach = useCallback(
    (node: T | null) => {
      detach();
      if (!node || disabled || typeof window === "undefined") {
        setIsSticky(false);
        return;
      }

      const update = () => {
        setIsSticky(getStickyState(node, "bottom", offset));
      };

      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update, { passive: true });

      cleanupRef.current = () => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    },
    [detach, disabled, offset],
  );

  const ref = useCallback(
    (node: T | null) => {
      if (nodeRef.current === node) return;
      nodeRef.current = node;
      attach(node);
    },
    [attach],
  );

  useEffect(() => {
    attach(nodeRef.current);
    return detach;
  }, [attach, detach]);

  const style = useMemo<CSSProperties>(
    () => (disabled ? {} : { position: "sticky", bottom: offset }),
    [disabled, offset],
  );

  return { ref, style, isSticky };
}
