"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { useSidebar } from "../../providers/sidebar-provider";
import type {
  SidebarCollapsible,
  SidebarPosition,
  SidebarVariant,
} from "../../providers/sidebar-provider";
import { Sheet } from "../sheet/sheet";
import { SheetContent } from "../sheet/sheet-content";

/**
 * Supported surface effects for {@link Sidebar}.
 */
export type SidebarEffect = "none" | "frost" | "blur";

/**
 * Class-variance-authority definition for {@link Sidebar}.
 */
export const sidebarSurfaceVariants = cva(
  "flex flex-col border-(--border) bg-(--surface) text-(--foreground) transition-all duration-200",
  {
    variants: {
      variant: {
        sidebar: "",
        floating: "m-2 rounded-(--radius-lg) border shadow-(--shadow-md)",
        inset: "border-0 bg-transparent",
      },
      effect: {
        none: "",
        frost:
          "border-(--frost-border) bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
        blur: "bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
      },
    },
    defaultVariants: {
      variant: "sidebar",
      effect: "none",
    },
  },
);

/**
 * Props accepted by {@link Sidebar}.
 */
export type SidebarProps = React.ComponentPropsWithoutRef<"aside"> &
  VariantProps<typeof sidebarSurfaceVariants> & {
    /** Overrides the placement edge from {@link SidebarProvider}. */
    position?: SidebarPosition;
    /** Visual style preset (`"sidebar"`, `"floating"`, `"inset"`). Defaults to `"sidebar"`. */
    variant?: SidebarVariant;
    /** Desktop collapse behavior (`"icon"`, `"offcanvas"`, `"none"`). Defaults to `"icon"`. */
    collapsible?: SidebarCollapsible;
    /** Surface glass/blur effect. Defaults to `"none"`. */
    effect?: SidebarEffect;
  };

/**
 * Adaptive navigation sidebar supporting left/right/top/bottom placements, icon-rail collapse, and mobile {@link Sheet} drawer mode.
 */
export function Sidebar({
  className,
  position: propPosition,
  variant = "sidebar",
  collapsible = "icon",
  effect = "none",
  children,
  ...props
}: SidebarProps) {
  const {
    state,
    isMobile,
    openMobile,
    setOpenMobile,
    position: ctxPosition,
  } = useSidebar();

  const activePosition = propPosition ?? ctxPosition;
  const isHorizontal = activePosition === "top" || activePosition === "bottom";
  const isRight = activePosition === "right";
  const isCollapsed = collapsible !== "none" && state === "collapsed";

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          side={isRight ? "right" : "left"}
          size="s"
          effect={effect}
          showCloseButton={false}
          className={cn("p-0", className)}
        >
          <aside
            data-slot="sidebar"
            data-mobile="true"
            className="flex h-full w-full flex-col"
            {...props}
          >
            {children}
          </aside>
        </SheetContent>
      </Sheet>
    );
  }

  if (isHorizontal) {
    return (
      <header
        data-slot="sidebar"
        data-position={activePosition}
        data-variant={variant}
        className={cn(
          sidebarSurfaceVariants({ variant, effect }),
          "gap-3 px-4 py-2 z-30 w-full shrink-0 flex-row items-center",
          activePosition === "top" ? "border-b" : "order-last border-t",
          className,
        )}
        {...props}
      >
        {children}
      </header>
    );
  }

  const widthClass = isCollapsed
    ? collapsible === "offcanvas"
      ? "w-0 overflow-hidden border-0 opacity-0"
      : "w-14"
    : "w-64";

  const borderEdge =
    variant === "floating" || variant === "inset"
      ? ""
      : isRight
        ? "border-s"
        : "border-e";

  return (
    <aside
      data-slot="sidebar"
      data-state={state}
      data-position={activePosition}
      data-collapsible={isCollapsed ? collapsible : ""}
      data-variant={variant}
      className={cn(
        "peer/sidebar group/sidebar relative shrink-0",
        sidebarSurfaceVariants({ variant, effect }),
        borderEdge,
        widthClass,
        isRight && "order-last",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  );
}
