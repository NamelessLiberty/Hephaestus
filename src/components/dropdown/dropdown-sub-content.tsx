"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { getNearestTheme } from "../../hooks/use-nearest-theme";
import { cn } from "../../lib/utils";
import { useDropdownSub } from "./dropdown-context";
import { dropdownContentVariants } from "./dropdown-content";

const SUBMENU_GAP = 4;
const VIEWPORT_PADDING = 8;

/**
 * Props accepted by {@link DropdownSubContent}.
 */
export type DropdownSubContentProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Portal-rendered submenu panel anchored beside {@link DropdownSubTrigger}.
 */
export function DropdownSubContent({
  className,
  style,
  children,
  ...props
}: DropdownSubContentProps) {
  const { open, setOpen, cancelClose, scheduleClose, subTriggerRef } =
    useDropdownSub();
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [coords, setCoords] = React.useState<{
    top: number;
    left: number;
  } | null>(null);

  React.useLayoutEffect(() => {
    if (!open || !subTriggerRef.current || !contentRef.current) {
      setCoords(null);
      return;
    }
    const tRect = subTriggerRef.current.getBoundingClientRect();
    const cRect = contentRef.current.getBoundingClientRect();
    const isRtl = getComputedStyle(subTriggerRef.current).direction === "rtl";
    let left = isRtl
      ? tRect.left - cRect.width - SUBMENU_GAP
      : tRect.right + SUBMENU_GAP;
    if (left + cRect.width > window.innerWidth - VIEWPORT_PADDING) {
      left = Math.max(VIEWPORT_PADDING, tRect.left - cRect.width - SUBMENU_GAP);
    }
    const top = Math.min(
      tRect.top,
      window.innerHeight - cRect.height - VIEWPORT_PADDING,
    );
    setCoords({ top: Math.max(VIEWPORT_PADDING, top), left });
  }, [open, subTriggerRef]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={contentRef}
      role="menu"
      data-slot="dropdown-sub-content"
      data-theme={getNearestTheme(subTriggerRef.current)}
      onMouseEnter={() => (cancelClose ? cancelClose() : setOpen(true))}
      onMouseLeave={() => (scheduleClose ? scheduleClose() : setOpen(false))}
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
    document.body,
  );
}
