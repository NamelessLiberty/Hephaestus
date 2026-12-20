"use client"

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { IconChevronDown } from "../../icons"
import { Number as NumberUtils } from "../../lib/number"
import { cn } from "../../lib/utils"
import { AppSidebarNavigationContext } from "../../providers/app-sidebar-provider"
import type { AppSidebarConfig, SidebarItemChild } from "../../providers/app-sidebar-provider"
import type { SidebarPosition } from "../../providers/sidebar-provider"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Dropdown } from "../dropdown/dropdown"
import { DropdownContent } from "../dropdown/dropdown-content"
import { DropdownItem } from "../dropdown/dropdown-item"
import { DropdownSub } from "../dropdown/dropdown-sub"
import { DropdownSubContent } from "../dropdown/dropdown-sub-content"
import { DropdownSubTrigger } from "../dropdown/dropdown-sub-trigger"
import { DropdownTrigger } from "../dropdown/dropdown-trigger"
import { Sidebar } from "../sidebar/sidebar"
import { SidebarContent } from "../sidebar/sidebar-content"
import { SidebarFooter } from "../sidebar/sidebar-footer"
import { SidebarGroup, SidebarGroupLabel } from "../sidebar/sidebar-group"
import { SidebarHeader } from "../sidebar/sidebar-header"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../sidebar/sidebar-menu"

const MAX_NAV_DEPTH = 5

function formatBadge(badge: string | number | undefined): string | null {
  if (badge === undefined || badge === null || badge === "") return null
  if (typeof badge === "number") return NumberUtils.formatBadge(badge, 2)
  const numeric = Number(badge)
  if (!Number.isNaN(numeric) && String(badge).trim() !== "") return NumberUtils.formatBadge(numeric, 2)
  return String(badge)
}

function isRouteActive(pathname: string, href?: string, searchParams?: ReturnType<typeof useSearchParams>): boolean {
  if (!href) return false
  const [targetPath, targetQuery] = href.split("?")
  if (!targetPath) return false
  const pathMatch = targetPath === "/" ? pathname === "/" : pathname === targetPath || pathname.startsWith(`${targetPath}/`)
  if (!pathMatch) return false
  if (!targetQuery || !searchParams) return true
  const expected = new URLSearchParams(targetQuery)
  for (const [k, v] of expected.entries()) {
    if (searchParams.get(k) !== v) return false
  }
  return true
}

function hasActiveDescendant(item: SidebarItemChild, pathname: string, searchParams: ReturnType<typeof useSearchParams>, maxDepth = MAX_NAV_DEPTH, depth = 1): boolean {
  if (depth > maxDepth || !item.children) return false
  for (const child of item.children) {
    if (child.isActive !== undefined ? child.isActive : isRouteActive(pathname, child.href, searchParams)) return true
    if (hasActiveDescendant(child, pathname, searchParams, maxDepth, depth + 1)) return true
  }
  return false
}

function renderHorizontalSubDropdowns(
  children: SidebarItemChild[],
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>,
  onNavigate: (child: SidebarItemChild) => void,
  depth = 2
): React.ReactNode {
  return children.map((child, idx) => {
    const isSubActive = child.isActive !== undefined ? child.isActive : isRouteActive(pathname, child.href, searchParams)
    const nested = depth < MAX_NAV_DEPTH && child.children?.length ? child.children : undefined
    const isDescActive = !!nested && hasActiveDescendant(child, pathname, searchParams, MAX_NAV_DEPTH, depth + 1)

    if (nested) {
      return (
        <DropdownSub key={idx}>
          <DropdownSubTrigger className={cn((isSubActive || isDescActive) && "font-semibold text-(--color-primary-vibrant)")}>
            <span className="flex items-center gap-2">
              {child.icon}
              <span>{child.label}</span>
            </span>
          </DropdownSubTrigger>
          <DropdownSubContent>
            {child.href ? (
              <DropdownItem onClick={() => onNavigate(child)}>
                <span className="flex items-center gap-2">
                  {child.icon}
                  <span>{child.label}</span>
                </span>
              </DropdownItem>
            ) : null}
            {renderHorizontalSubDropdowns(nested, pathname, searchParams, onNavigate, depth + 1)}
          </DropdownSubContent>
        </DropdownSub>
      )
    }

    const badgeText = formatBadge(child.badge)
    return (
      <DropdownItem key={idx} className={cn(isSubActive && "font-semibold text-(--color-primary-vibrant)")} onClick={() => onNavigate(child)}>
        <span className="flex items-center gap-2">
          {child.icon}
          <span>{child.label}</span>
        </span>
        {badgeText ? <Badge variant="secondary">{badgeText}</Badge> : null}
      </DropdownItem>
    )
  })
}

function renderVerticalSubMenu(
  children: SidebarItemChild[],
  parentKey: string,
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>,
  openItems: Record<string, boolean>,
  toggleItem: (key: string) => void,
  onNavClick: (e: React.MouseEvent, item: SidebarItemChild) => void,
  depth = 2
): React.ReactNode {
  return (
    <ul className="ms-3.5 mt-1 flex flex-col gap-0.5 border-s border-(--border)/60 ps-2">
      {children.map((child, idx) => {
        if (child.component) return <SidebarMenuItem key={idx}>{child.component}</SidebarMenuItem>
        const subKey = `${parentKey}:${child.dataKey ?? child.label}:${idx}`
        const isActive = child.isActive !== undefined ? child.isActive : isRouteActive(pathname, child.href, searchParams)
        const nested = depth < MAX_NAV_DEPTH && child.children?.length ? child.children : undefined
        const isDescActive = !!nested && hasActiveDescendant(child, pathname, searchParams, MAX_NAV_DEPTH, depth + 1)
        const isOpen = openItems[subKey] !== undefined ? openItems[subKey] : isDescActive
        const badgeText = formatBadge(child.badge)

        return (
          <SidebarMenuItem key={idx}>
            <SidebarMenuButton size="s" href={child.href} isActive={isActive} onClick={(e: React.MouseEvent) => (nested ? toggleItem(subKey) : onNavClick(e, child))}>
              <span className="flex min-w-0 flex-1 items-center gap-2">
                {child.icon}
                <span className="truncate">{child.label}</span>
              </span>
              {badgeText ? <Badge variant="secondary">{badgeText}</Badge> : null}
              {nested ? <IconChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} /> : null}
            </SidebarMenuButton>
            {nested && isOpen ? renderVerticalSubMenu(nested, subKey, pathname, searchParams, openItems, toggleItem, onNavClick, depth + 1) : null}
          </SidebarMenuItem>
        )
      })}
    </ul>
  )
}

export interface AppSidebarProps {
  config?: AppSidebarConfig
  header?: React.ReactNode
  footer?: React.ReactNode
  position?: SidebarPosition
  hiddenRoutes?: string[]
  className?: string
}

export function AppSidebar({ config: configProp, header, footer, position: positionProp, hiddenRoutes, className }: AppSidebarProps) {
  const ctx = React.useContext(AppSidebarNavigationContext)
  const config = configProp ?? ctx?.sidebarConfig ?? []
  const position = positionProp ?? ctx?.position ?? "left"
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({})

  const toggleItem = React.useCallback((key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const handleNavClick = React.useCallback(
    (e: React.MouseEvent, item: SidebarItemChild) => {
      item.onClick?.(e)
      if (e.defaultPrevented || item.preventRedirect || !item.href) return
      e.preventDefault()
      router.push(item.href)
    },
    [router]
  )

  if (hiddenRoutes?.some((route) => pathname === route || pathname.startsWith(`${route}/`))) {
    return null
  }

  if (position === "top" || position === "bottom") {
    return (
      <nav className={cn("flex w-full items-center gap-2 border-b bg-surface px-4 py-2", position === "bottom" && "border-t border-b-0", className)}>
        {header}
        <div className="flex flex-1 items-center gap-1 overflow-x-auto">
          {config.flatMap((section, sIdx) =>
            section.items.map((item, iIdx) => {
              const isActive = item.isActive !== undefined ? item.isActive : isRouteActive(pathname, item.href, searchParams)
              const hasChildren = Boolean(item.children?.length)
              if (hasChildren && item.children) {
                return (
                  <Dropdown key={`${sIdx}-${iIdx}`}>
                    <DropdownTrigger variant={isActive ? "secondary" : "ghost"} size="s">
                      {item.icon}
                      <span>{item.label}</span>
                      <IconChevronDown className="size-3.5" />
                    </DropdownTrigger>
                    <DropdownContent>{renderHorizontalSubDropdowns(item.children, pathname, searchParams, (child) => child.href && router.push(child.href))}</DropdownContent>
                  </Dropdown>
                )
              }
              return (
                <Button key={`${sIdx}-${iIdx}`} variant={isActive ? "secondary" : "ghost"} size="s" onClick={(e) => handleNavClick(e, item)}>
                  {item.icon}
                  <span>{item.label}</span>
                </Button>
              )
            })
          )}
        </div>
        {footer}
      </nav>
    )
  }

  return (
    <Sidebar className={className}>
      {header ? <SidebarHeader>{header}</SidebarHeader> : null}
      <SidebarContent>
        {config.map((section, sIdx) => (
          <SidebarGroup key={`${section.dataKey ?? section.section}-${sIdx}`}>
            <SidebarGroupLabel>{section.section}</SidebarGroupLabel>
            <SidebarMenu>
              {section.items.map((item, iIdx) => {
                if (item.component) return <SidebarMenuItem key={iIdx}>{item.component}</SidebarMenuItem>
                const key = `${section.dataKey ?? section.section}:${item.dataKey ?? item.label}:${iIdx}`
                const isActive = item.isActive !== undefined ? item.isActive : isRouteActive(pathname, item.href, searchParams)
                const hasChildren = Boolean(item.children?.length)
                const isDescActive = hasChildren && hasActiveDescendant(item, pathname, searchParams)
                const isOpen = openItems[key] !== undefined ? openItems[key] : isDescActive
                const badgeText = formatBadge(item.badge)

                return (
                  <SidebarMenuItem key={iIdx}>
                    <SidebarMenuButton href={item.href} isActive={isActive} onClick={(e: React.MouseEvent) => (hasChildren ? toggleItem(key) : handleNavClick(e, item))}>
                      <span className="flex min-w-0 flex-1 items-center gap-2">
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </span>
                      {badgeText ? <Badge variant="secondary">{badgeText}</Badge> : null}
                      {hasChildren ? <IconChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} /> : null}
                    </SidebarMenuButton>
                    {hasChildren && item.children && isOpen
                      ? renderVerticalSubMenu(item.children, key, pathname, searchParams, openItems, toggleItem, handleNavClick)
                      : null}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      {footer ? <SidebarFooter>{footer}</SidebarFooter> : null}
    </Sidebar>
  )
}
