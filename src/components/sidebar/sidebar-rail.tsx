"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { useSidebar } from "../../providers/sidebar-provider"

/**
 * Props accepted by {@link SidebarRail}.
 */
export type SidebarRailProps = React.ComponentPropsWithoutRef<"button">

/**
 * Slim interactive edge rail on desktop {@link Sidebar} to toggle expanded/collapsed state.
 */
export function SidebarRail({ className, onClick, ...props }: SidebarRailProps) {
  const { toggleSidebar, position } = useSidebar()
  const { t } = useHephaestusI18n()
  const isRight = position === "right"

  return (
    <button
      type="button"
      data-slot="sidebar-rail"
      aria-label={t("sidebar.toggle")}
      tabIndex={-1}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          toggleSidebar()
        }
      }}
      className={cn("inset-y-0 w-2 sm:block absolute z-20 hidden cursor-ew-resize transition-colors", "hover:bg-[color-mix(in_srgb,var(--primary)_30%,transparent)]", isRight ? "-start-1" : "-end-1", className)}
      {...props}
    />
  )
}
