"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cva } from "class-variance-authority";

import { getNearestTheme } from "../../hooks/use-nearest-theme";
import { cn } from "../../lib/utils";
import { useDropdown } from "./dropdown-context";
import type { DropdownAlign, DropdownSide } from "./dropdown-context";

const DEFAULT_OFFSET = 6;
const VIEWPORT_PADDING = 8;
const HALF_DIVISOR = 2;

/**
 * Class-variance-authority definition for {@link DropdownContent}.
 */
export const dropdownContentVariants = cva(
  [
    "fixed z-[120] min-w-44 rounded-(--radius-md) border border-(--frost-border) bg-(--frost-bg) p-1 text-(--foreground) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))] outline-none",
    "alert-enter",
  ].join(" "),
);

function computeDropdownCoords(
  trigger: HTMLElement,
  content: HTMLElement,
  side: DropdownSide,
  align: DropdownAlign,
  offset: number,
) {
  const tRect = trigger.getBoundingClientRect();
  const cRect = content.getBoundingClientRect();
  const isRtl = getComputedStyle(trigger).direction === "rtl";

  let top =
    side === "bottom"
      ? tRect.bottom + offset
      : tRect.top - cRect.height - offset;
  if (
    side === "bottom" &&
    top + cRect.height > window.innerHeight - VIEWPORT_PADDING
  ) {
    top = Math.max(VIEWPORT_PADDING, tRect.top - cRect.height - offset);
  } else if (side === "top" && top < VIEWPORT_PADDING) {
    top = Math.min(
      window.innerHeight - cRect.height - VIEWPORT_PADDING,
      tRect.bottom + offset,
    );
  }

  let left = tRect.left;
  if (align === "center") {
    left = tRect.left + (tRect.width - cRect.width) / HALF_DIVISOR;
  } else if ((align === "end" && !isRtl) || (align === "start" && isRtl)) {
    left = tRect.right - cRect.width;
  }
  left = Math.max(
    VIEWPORT_PADDING,
    Math.min(left, window.innerWidth - cRect.width - VIEWPORT_PADDING),
  );

  return { top, left };
}

/**
 * Props accepted by {@link DropdownContent}.
 */
export interface DropdownContentProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Preferred vertical side relative to the trigger. Defaults to `"bottom"`. */
  side?: DropdownSide;
  /** Horizontal alignment relative to the trigger. Defaults to `"start"`. */
  align?: DropdownAlign;
  /** Pixel gap between trigger and menu. Defaults to `6`. */
  offset?: number;
  /** Optional portal target element. Defaults to `document.body`. */
  container?: Element | DocumentFragment | null;
  /** Optional external anchor element when no {@link DropdownTrigger} is rendered. */
  anchorEl?: HTMLElement | null;
}

/**
 * Portal-rendered menu surface positioned relative to {@link DropdownTrigger}.
 */
export function DropdownContent({
  className,
  side = "bottom",
  align = "start",
  offset = DEFAULT_OFFSET,
  container,
  anchorEl,
  style,
  children,
  ...props
}: DropdownContentProps) {
  const { open, triggerRef, contentRef } = useDropdown();
  const [coords, setCoords] = React.useState<{
    top: number;
    left: number;
  } | null>(null);

  React.useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    const update = () => {
      const anchor = anchorEl ?? triggerRef.current;
      if (anchor && contentRef.current) {
        setCoords(
          computeDropdownCoords(
            anchor,
            contentRef.current,
            side,
            align,
            offset,
          ),
        );
      }
    };
    update();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      const anchor = anchorEl ?? triggerRef.current;
      if (anchor) ro.observe(anchor);
      if (document.body) ro.observe(document.body);
    }
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, side, align, offset, triggerRef, contentRef, anchorEl]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={contentRef}
      role="menu"
      data-slot="dropdown-content"
      data-theme={getNearestTheme(anchorEl ?? triggerRef.current)}
      data-side={side}
      data-align={align}
      style={{
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        visibility: coords ? "visible" : "hidden",
        ...style,
      }}
      className={cn(dropdownContentVariants(), className)}
      {...props}
    >
      {children}
    </div>,
    container ?? document.body,
  );
}
