"use client"

import * as React from "react"
import { IconLayoutSidebar } from "../../icons"

import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { useSidebar } from "../../providers/sidebar-provider"
import { Button } from "../button/button"
import type { ButtonElementProps } from "../button/button"

/**
 * Props accepted by {@link SidebarTrigger}.
 */
export type SidebarTriggerProps = Omit<ButtonElementProps, "href">

/**
 * Button that toggles the enclosing {@link SidebarProvider} open/collapsed (or mobile drawer) state.
 */
export function SidebarTrigger({ variant = "ghost", size = "s", iconOnly = true, className, onClick, children, ...props }: SidebarTriggerProps) {
  const { toggleSidebar, open, isMobile, openMobile } = useSidebar()
  const { t } = useHephaestusI18n()
  const expanded = isMobile ? openMobile : open

  return (
    <Button
      data-slot="sidebar-trigger"
      variant={variant}
      size={size}
      iconOnly={iconOnly}
      aria-label={t("sidebar.toggle")}
      aria-expanded={expanded}
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          toggleSidebar()
        }
      }}
      {...props}
    >
      {children ?? <IconLayoutSidebar aria-hidden="true" />}
    </Button>
  )
}
