"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * Supported surface effects for {@link RadialMenu}.
 */
export type RadialMenuEffect = "none" | "frost" | "blur";

/**
 * Single item rendered along the {@link RadialMenu} semi-circle orbit.
 */
export type RadialMenuItem = {
  /** Unique identifier for the item. */
  id: string;
  /** Accessible label and optional tooltip text. */
  label: string;
  /** Icon element rendered inside the radial node. */
  icon: React.ReactNode;
  /** Optional navigation href. */
  href?: string;
  /** Whether this item is currently active. */
  isActive?: boolean;
  /** Optional click callback. */
  onClick?: () => void;
};

/**
 * Class-variance-authority definition for {@link RadialMenu} item nodes and orbit track.
 */
export const radialMenuVariants = cva(
  "ease-out pointer-events-auto border transition-all duration-200",
  {
    variants: {
      effect: {
        none: "border-(--border) bg-(--surface) text-(--foreground) shadow-(--shadow-lg)",
        frost:
          "border-(--frost-border) bg-(--frost-bg) text-(--foreground) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "border-(--border) bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] text-(--foreground) shadow-(--shadow-lg) [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      effect: "frost",
    },
  },
);

export type RadialMenuProps = VariantProps<typeof radialMenuVariants> & {
  /** Whether the semi-circle menu is open. */
  open: boolean;
  /** Callback when open state changes. */
  onOpenChange: (open: boolean) => void;
  /** Items arranged along the rotating top-half orbit. */
  items: RadialMenuItem[];
  /** Optional anchor element used to center the orbit on the trigger in a viewport portal. */
  anchorRef?: React.RefObject<HTMLElement | null>;
  /** Orbit radius in pixels from the center of the anchor to the center of each item. Defaults to `108`. */
  radius?: number;
  /** Surface glass/blur effect. Defaults to `"frost"`. */
  effect?: RadialMenuEffect;
  /** Optional callback invoked when an item is selected. */
  onSelect?: (item: RadialMenuItem) => void;
  /** Additional classes for the orbit container. */
  className?: string;
  /** Accessible label for the menu. */
  ariaLabel?: string;
};

const DEFAULT_ORBIT_RADIUS = 108;
const DEFAULT_STEP_DEG = 34;
const MAX_VISIBLE_SPAN_DEG = 136;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generic rotating top-half semi-circle orbit menu centered around an anchor trigger.
 * Supports touch/pointer drag rotation, wheel rotation, and smooth fan-out entry animation.
 */
export function RadialMenu({
  open,
  onOpenChange,
  items,
  anchorRef,
  radius = DEFAULT_ORBIT_RADIUS,
  effect = "frost",
  onSelect,
  className,
  ariaLabel = "Radial menu",
}: RadialMenuProps): React.JSX.Element | null {
  const [mounted, setMounted] = React.useState(false);
  const [entered, setEntered] = React.useState(false);
  const [anchorPos, setAnchorPos] = React.useState<{
    x: number;
    y: number;
  } | null>(null);
  const [rotationDeg, setRotationDeg] = React.useState(0);

  const dragStateRef = React.useRef<{
    active: boolean;
    startX: number;
    startRotation: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startRotation: 0,
    moved: false,
  });

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const count = items.length;
  const stepDeg = React.useMemo(() => {
    if (count <= 1) return 0;
    if (count <= 5) return MAX_VISIBLE_SPAN_DEG / (count - 1);
    return DEFAULT_STEP_DEG;
  }, [count]);

  const totalSpan = Math.max(0, (count - 1) * stepDeg);
  const maxRotation = Math.max(0, (totalSpan - MAX_VISIBLE_SPAN_DEG) / 2 + 14);
  const minRotation = -maxRotation;

  // Center active item (or middle item) at -90deg when opening, and trigger entry rotation
  React.useEffect(() => {
    if (!open) {
      setEntered(false);
      return;
    }

    const activeIdx = items.findIndex((it) => it.isActive);
    const centerIdx = (count - 1) / 2;
    if (activeIdx !== -1 && stepDeg > 0) {
      const targetOffset = (centerIdx - activeIdx) * stepDeg;
      setRotationDeg(clamp(targetOffset, minRotation, maxRotation));
    } else {
      setRotationDeg(0);
    }

    if (anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setAnchorPos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }

    const raf = requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [open, anchorRef, items, count, stepDeg, minRotation, maxRotation]);

  // Update anchor position on resize while open
  React.useEffect(() => {
    if (!open || !anchorRef?.current) return;
    const updatePos = () => {
      if (!anchorRef.current) return;
      const rect = anchorRef.current.getBoundingClientRect();
      setAnchorPos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    };
    window.addEventListener("resize", updatePos);
    return () => window.removeEventListener("resize", updatePos);
  }, [open, anchorRef]);

  // Dismiss on Escape
  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open || !mounted || count === 0) return null;

  const centerIdx = (count - 1) / 2;
  const trackOuterRadius = radius + 28;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startRotation: rotationDeg,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    const next = clamp(
      dragStateRef.current.startRotation + dx * 0.55,
      minRotation,
      maxRotation,
    );
    setRotationDeg(next);
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta !== 0) {
      setRotationDeg((prev) =>
        clamp(prev - delta * 0.2, minRotation, maxRotation),
      );
    }
  };

  const menuBody = (
    <>
      {/* Backdrop to dismiss on outside tap */}
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className="inset-0 bg-black/25 fixed z-[55] backdrop-blur-[1px] transition-opacity duration-200"
      />

      {/* Orbit container centered on the middle icon, spanning the top half */}
      <div
        role="menu"
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        style={{
          width: trackOuterRadius * 2,
          height: trackOuterRadius,
          ...(anchorPos
            ? {
                position: "fixed",
                left: anchorPos.x,
                top: anchorPos.y,
                transform: "translate(-50%, -100%)",
              }
            : {
                position: "absolute",
                left: "50%",
                bottom: "50%",
                transform: "translate(-50%, 0)",
              }),
          touchAction: "none",
        }}
        className={cn("pointer-events-auto z-[60] select-none", className)}
      >
        {/* Subtle semi-circular orbit track around the middle icon */}
        <div
          aria-hidden="true"
          style={{
            width: radius * 2,
            height: radius,
          }}
          className={cn(
            "bottom-0 ease-out pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-t-full border border-b-0 border-(--border)/45 transition-all duration-300",
            entered ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        />

        {/* Orbiting items along the top-half semi-circle */}
        {items.map((item, idx) => {
          const baseAngleDeg = -90 + (idx - centerIdx) * stepDeg;
          const entryOffsetDeg = entered ? 0 : -28;
          const angleDeg = baseAngleDeg + rotationDeg + entryOffsetDeg;
          const angleRad = (angleDeg * Math.PI) / 180;

          const currentOrbitRadius = entered ? radius : radius * 0.45;
          const xOffset = Math.cos(angleRad) * currentOrbitRadius;
          const yOffset = Math.sin(angleRad) * currentOrbitRadius; // negative = upward

          // Keep items cleanly on the top half (-172deg .. -8deg)
          const isVisibleOnArc = angleDeg >= -172 && angleDeg <= -8;
          const edgeFade =
            angleDeg < -156
              ? clamp((angleDeg + 172) / 16, 0, 1)
              : angleDeg > -24
                ? clamp((-8 - angleDeg) / 16, 0, 1)
                : 1;

          const itemStyle: React.CSSProperties = {
            left: `calc(50% + ${xOffset.toFixed(2)}px)`,
            bottom: `${(-yOffset).toFixed(2)}px`,
            transform: `translate(-50%, 50%) scale(${entered ? 1 : 0.6})`,
            opacity: entered ? edgeFade : 0,
            pointerEvents: isVisibleOnArc ? "auto" : "none",
          };

          const nodeClasses = cn(
            radialMenuVariants({ effect }),
            "group size-11 absolute flex cursor-pointer items-center justify-center rounded-full hover:scale-110 active:scale-95",
            item.isActive && "border-primary/80 ring-primary/45 ring-2",
          );

          const handleItemClick = (e: React.MouseEvent) => {
            if (dragStateRef.current.moved) {
              e.preventDefault();
              return;
            }
            item.onClick?.();
            onSelect?.(item);
            onOpenChange(false);
          };

          if (item.href) {
            return (
              <Link
                key={item.id}
                href={item.href}
                role="menuitem"
                aria-label={item.label}
                title={item.label}
                draggable={false}
                style={itemStyle}
                onClick={handleItemClick}
                className={nodeClasses}
              >
                {item.icon}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              aria-label={item.label}
              title={item.label}
              style={itemStyle}
              onClick={handleItemClick}
              className={nodeClasses}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </>
  );

  if (anchorRef) {
    return createPortal(menuBody, document.body);
  }

  return menuBody;
}
