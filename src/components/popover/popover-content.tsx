"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cva } from "class-variance-authority";

import { getNearestTheme } from "../../hooks/use-nearest-theme";
import { cn } from "../../lib/utils";
import { usePopover } from "./popover-context";
import type { PopoverAlign, PopoverSide } from "./popover-context";

const DEFAULT_OFFSET = 8;
const VIEWPORT_PADDING = 8;
const HALF_DIVISOR = 2;

/**
 * Class-variance-authority definition for {@link PopoverContent}.
 */
export const popoverContentVariants = cva(
  [
    "fixed z-[120] flex w-72 flex-col gap-3 rounded-(--radius-md) border border-(--frost-border) bg-(--frost-bg) p-4 text-sm text-(--foreground) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))] outline-none",
    "alert-enter",
  ].join(" "),
);

function computePopoverCoords(
  trigger: HTMLElement,
  content: HTMLElement,
  side: PopoverSide,
  align: PopoverAlign,
  offset: number,
) {
  const tRect = trigger.getBoundingClientRect();
  const cRect = content.getBoundingClientRect();
  const isRtl = getComputedStyle(trigger).direction === "rtl";

  let top: number;
  let left: number;

  if (side === "top" || side === "bottom") {
    top =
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

    if (align === "center") {
      left = tRect.left + (tRect.width - cRect.width) / HALF_DIVISOR;
    } else if ((align === "end" && !isRtl) || (align === "start" && isRtl)) {
      left = tRect.right - cRect.width;
    } else {
      left = tRect.left;
    }
  } else {
    left =
      side === "right"
        ? tRect.right + offset
        : tRect.left - cRect.width - offset;
    if (
      side === "right" &&
      left + cRect.width > window.innerWidth - VIEWPORT_PADDING
    ) {
      left = Math.max(VIEWPORT_PADDING, tRect.left - cRect.width - offset);
    } else if (side === "left" && left < VIEWPORT_PADDING) {
      left = Math.min(
        window.innerWidth - cRect.width - VIEWPORT_PADDING,
        tRect.right + offset,
      );
    }

    if (align === "center") {
      top = tRect.top + (tRect.height - cRect.height) / HALF_DIVISOR;
    } else if (align === "end") {
      top = tRect.bottom - cRect.height;
    } else {
      top = tRect.top;
    }
  }

  return {
    top: Math.max(
      VIEWPORT_PADDING,
      Math.min(top, window.innerHeight - cRect.height - VIEWPORT_PADDING),
    ),
    left: Math.max(
      VIEWPORT_PADDING,
      Math.min(left, window.innerWidth - cRect.width - VIEWPORT_PADDING),
    ),
  };
}

/**
 * Props accepted by {@link PopoverContent}.
 */
export type PopoverContentProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Preferred side relative to {@link PopoverTrigger}. Defaults to `"bottom"`. */
  side?: PopoverSide;
  /** Alignment along the perpendicular axis. Defaults to `"center"`. */
  align?: PopoverAlign;
  /** Pixel gap between trigger and popover panel. Defaults to `8`. */
  offset?: number;
};

/**
 * Portal-rendered floating panel positioned relative to {@link PopoverTrigger}.
 */
export function PopoverContent({
  className,
  side = "bottom",
  align = "center",
  offset = DEFAULT_OFFSET,
  style,
  children,
  ...props
}: PopoverContentProps) {
  const { open, triggerRef, contentRef, contentId } = usePopover();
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
      if (triggerRef.current !== null && contentRef.current !== null) {
        setCoords(
          computePopoverCoords(
            triggerRef.current,
            contentRef.current,
            side,
            align,
            offset,
          ),
        );
      }
    };
    update();
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (resizeObserver !== null) {
      if (contentRef.current !== null) {
        resizeObserver.observe(contentRef.current);
      }
      if (triggerRef.current !== null) {
        resizeObserver.observe(triggerRef.current);
      }
    }
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, side, align, offset, triggerRef, contentRef]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={contentRef}
      id={contentId}
      role="dialog"
      data-slot="popover-content"
      data-theme={getNearestTheme(triggerRef.current)}
      data-side={side}
      data-align={align}
      style={{
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        visibility: coords !== null ? "visible" : "hidden",
        ...style,
      }}
      className={cn(popoverContentVariants(), className)}
      {...props}
    >
      {children}
    </div>,
    document.body,
  );
}
