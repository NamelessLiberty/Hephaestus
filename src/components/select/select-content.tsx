"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cva } from "class-variance-authority";

import { getNearestTheme } from "../../hooks/use-nearest-theme";
import { cn } from "../../lib/utils";
import { useSelect } from "./select-context";

const DEFAULT_OFFSET = 6;
const VIEWPORT_PADDING = 8;

/**
 * Class-variance-authority definition for {@link SelectContent}.
 */
export const selectContentVariants = cva(
  [
    "fixed z-[120] max-h-72 overflow-y-auto rounded-(--radius-md) border border-(--frost-border) bg-(--frost-bg) p-1 text-(--foreground) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))] outline-none scrollbar scrollbar-thin",
    "alert-enter",
  ].join(" "),
);

/**
 * Props accepted by {@link SelectContent}.
 */
export interface SelectContentProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Pixel gap between trigger and listbox. Defaults to `6`. */
  offset?: number;
}

/**
 * Portal-rendered listbox panel positioned relative to {@link SelectTrigger}.
 */
export function SelectContent({
  className,
  offset = DEFAULT_OFFSET,
  style,
  children,
  ...props
}: SelectContentProps) {
  const { open, multiple, triggerRef, contentRef } = useSelect();
  const [coords, setCoords] = React.useState<{
    top: number;
    left: number;
    minWidth: number;
  } | null>(null);

  React.useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    const update = () => {
      if (!triggerRef.current || !contentRef.current) return;
      const tRect = triggerRef.current.getBoundingClientRect();
      const cRect = contentRef.current.getBoundingClientRect();
      let top = tRect.bottom + offset;
      if (top + cRect.height > window.innerHeight - VIEWPORT_PADDING) {
        top = Math.max(VIEWPORT_PADDING, tRect.top - cRect.height - offset);
      }
      const left = Math.max(
        VIEWPORT_PADDING,
        Math.min(
          tRect.left,
          window.innerWidth -
            Math.max(tRect.width, cRect.width) -
            VIEWPORT_PADDING,
        ),
      );
      setCoords({ top, left, minWidth: tRect.width });
    };
    update();
    const selectedEl = contentRef.current?.querySelector<HTMLElement>(
      "[data-selected=true]",
    );
    selectedEl?.scrollIntoView({ block: "center" });
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, offset, triggerRef, contentRef]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={contentRef}
      role="listbox"
      aria-multiselectable={multiple || undefined}
      data-slot="select-content"
      data-theme={getNearestTheme(triggerRef.current)}
      style={{
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        minWidth: coords?.minWidth,
        visibility: coords ? "visible" : "hidden",
        ...style,
      }}
      className={cn(selectContentVariants(), className)}
      {...props}
    >
      {children}
    </div>,
    document.body,
  );
}
