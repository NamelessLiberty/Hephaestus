"use client"

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { IconChevronDown } from "../../icons"
import { Number as NumberUtils } from "../../lib/number"
import { cn } from "../../lib/utils"
import { AppSidebarNavigationContext } from "../../providers/app-sidebar-provider"
import type { AppSidebarConfig, SidebarItemChild, SidebarSectionIcon } from "../../providers/app-sidebar-provider"
import type { SidebarPosition, SidebarVariant } from "../../providers/sidebar-provider"
import { useSidebar } from "../../providers/sidebar-provider"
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

function renderSectionIcon(icon?: SidebarSectionIcon): React.ReactNode {
  if (!icon) return null
  if (typeof icon === "object" && icon !== null && "src" in icon && typeof icon.src === "string") {
    return <img src={icon.src} alt={icon.alt ?? ""} className={cn("size-4 shrink-0 rounded-(--radius-xs) object-cover", icon.className)} />
  }
  return icon as React.ReactNode
}

function formatBadge(badge: string | number | undefined): string | null {
  if (badge === undefined || badge === null || badge === "") return null
  if (typeof badge === "number") return NumberUtils.formatBadge(badge, 2)
  const numeric = Number(badge)
  if (!Number.isNaN(numeric) && String(badge).trim() !== "") return NumberUtils.formatBadge(numeric, 2)
  return String(badge)
}

function stripTrailingSlashes(path: string): string {
  let end = path.length
  while (end > 1 && path.charCodeAt(end - 1) === 47) end--
  return end === path.length ? path : path.slice(0, end)
}

function collectSidebarPaths(items: SidebarItemChild[], out: Set<string>, depth = 0): void {
  if (depth > MAX_NAV_DEPTH) return
  for (const item of items) {
    if (item.href) {
      const base = item.href.split("?")[0]
      if (base && base !== "/") out.add(stripTrailingSlashes(base))
    }
    if (item.children?.length) {
      collectSidebarPaths(item.children, out, depth + 1)
    }
  }
}

function getAllConfigPaths(config: AppSidebarConfig): Set<string> {
  const paths = new Set<string>()
  for (const section of config) {
    collectSidebarPaths(section.items, paths)
  }
  return paths
}

function isRouteActive(pathname: string, href?: string, searchParams?: ReturnType<typeof useSearchParams>, allPaths?: ReadonlySet<string>): boolean {
  if (!href) return false
  const [rawTargetPath, targetQuery] = href.split("?")
  if (!rawTargetPath) return false
  const targetPath = rawTargetPath === "/" ? "/" : stripTrailingSlashes(rawTargetPath)
  const exactMatch = pathname === targetPath
  const prefixMatch = targetPath !== "/" && pathname.startsWith(`${targetPath}/`)
  if (!exactMatch && !prefixMatch) return false

  // If only prefix-matched, yield to any more specific sidebar link that also matches pathname.
  if (!exactMatch && prefixMatch && allPaths) {
    for (const other of allPaths) {
      if (other.length > targetPath.length && (pathname === other || pathname.startsWith(`${other}/`))) {
        return false
      }
    }
  }

  if (!targetQuery || !searchParams) return true
  const expected = new URLSearchParams(targetQuery)
  for (const [k, v] of expected.entries()) {
    if (searchParams.get(k) !== v) return false
  }
  return true
}

function hasActiveDescendant(item: SidebarItemChild, pathname: string, searchParams: ReturnType<typeof useSearchParams>, allPaths: ReadonlySet<string>, maxDepth = MAX_NAV_DEPTH, depth = 1): boolean {
  if (depth > maxDepth || !item.children) return false
  for (const child of item.children) {
    if (child.isActive !== undefined ? child.isActive : isRouteActive(pathname, child.href, searchParams, allPaths)) return true
    if (hasActiveDescendant(child, pathname, searchParams, allPaths, maxDepth, depth + 1)) return true
  }
  return false
}

function renderHorizontalSubDropdowns(
  children: SidebarItemChild[],
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>,
  allPaths: ReadonlySet<string>,
  onNavigate: (child: SidebarItemChild) => void,
  depth = 2
): React.ReactNode {
  return children.map((child, idx) => {
    const isSubActive = child.isActive !== undefined ? child.isActive : isRouteActive(pathname, child.href, searchParams, allPaths)
    const nested = depth < MAX_NAV_DEPTH && child.children?.length ? child.children : undefined
    const isDescActive = !!nested && hasActiveDescendant(child, pathname, searchParams, allPaths, MAX_NAV_DEPTH, depth + 1)

    if (nested) {
      return (
        <DropdownSub key={idx}>
          <DropdownSubTrigger className={cn((isSubActive || isDescActive) && "font-semibold text-primary")}>
            <span className="gap-2 flex items-center">
              {child.icon}
              <span>{child.label}</span>
            </span>
          </DropdownSubTrigger>
          <DropdownSubContent>
            {child.href ? (
              <DropdownItem onClick={() => onNavigate(child)}>
                <span className="gap-2 flex items-center">
                  {child.icon}
                  <span>{child.label}</span>
                </span>
              </DropdownItem>
            ) : null}
            {renderHorizontalSubDropdowns(nested, pathname, searchParams, allPaths, onNavigate, depth + 1)}
          </DropdownSubContent>
        </DropdownSub>
      )
    }

    const badgeText = formatBadge(child.badge)
    return (
      <DropdownItem key={idx} className={cn(isSubActive && "font-semibold text-primary")} onClick={() => onNavigate(child)}>
        <span className="gap-2 flex items-center">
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
  allPaths: ReadonlySet<string>,
  openItems: Record<string, boolean>,
  toggleItem: (key: string) => void,
  onNavClick: (e: React.MouseEvent, item: SidebarItemChild) => void,
  depth = 2
): React.ReactNode {
  return (
    <ul className="ms-3.5 mt-1 gap-0.5 ps-2 flex flex-col border-s border-border/60">
      {children.map((child, idx) => {
        if (child.component) return <SidebarMenuItem key={idx}>{child.component}</SidebarMenuItem>
        const subKey = `${parentKey}:${child.dataKey ?? child.label}:${idx}`
        const isActive = child.isActive !== undefined ? child.isActive : isRouteActive(pathname, child.href, searchParams, allPaths)
        const nested = depth < MAX_NAV_DEPTH && child.children?.length ? child.children : undefined
        const isDescActive = !!nested && hasActiveDescendant(child, pathname, searchParams, allPaths, MAX_NAV_DEPTH, depth + 1)
        const isOpen = openItems[subKey] !== undefined ? openItems[subKey] : isDescActive
        const badgeText = formatBadge(child.badge)

        return (
          <SidebarMenuItem key={idx} className="relative">
            {isActive ? <span aria-hidden className="top-1.5 bottom-1.5 w-0.5 pointer-events-none absolute -start-[9px] rounded-full bg-primary" /> : null}
            <SidebarMenuButton size="s" href={child.href} isActive={isActive} onClick={(e: React.MouseEvent) => (nested ? toggleItem(subKey) : onNavClick(e, child))}>
              <span className="min-w-0 gap-2 flex flex-1 items-center">
                {child.icon}
                <span className="truncate">{child.label}</span>
              </span>
              {badgeText ? <Badge variant="secondary">{badgeText}</Badge> : null}
              {nested ? <IconChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} /> : null}
            </SidebarMenuButton>
            {nested && isOpen ? renderVerticalSubMenu(nested, subKey, pathname, searchParams, allPaths, openItems, toggleItem, onNavClick, depth + 1) : null}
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
  variant?: SidebarVariant
  hiddenRoutes?: string[]
  className?: string
}

export function AppSidebar({ config: configProp, header, footer, position: positionProp, variant = "inset", hiddenRoutes, className }: AppSidebarProps) {
  const ctx = React.useContext(AppSidebarNavigationContext)
  const rawConfig = configProp ?? ctx?.sidebarConfig ?? []
  const position = positionProp ?? ctx?.position ?? "left"
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isMobile } = useSidebar()
  const config = React.useMemo(
    () => (isMobile ? rawConfig : rawConfig.filter((section) => section.section.trim().toLowerCase() !== "#$phone")),
    [rawConfig, isMobile]
  )
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({})
  const allPaths = React.useMemo(() => getAllConfigPaths(config), [config])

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

  if ((position === "top" || position === "bottom") && !isMobile) {
    const isBottom = position === "bottom"
    return (
      <Sidebar position={position} variant={variant} className={cn("select-none", className)}>
        {header ? <div className="w-[240px] shrink-0">{header}</div> : null}
        <div className="min-w-0 relative flex flex-1 items-center overflow-hidden">
          <nav className="no-scrollbar min-w-0 px-2 py-1 flex flex-1 items-center justify-start overflow-x-auto select-none">
            <div className="gap-1 rounded-2xl p-1 shadow-2xs backdrop-blur-md mx-auto flex shrink-0 items-center border border-border/60 bg-accent/30">
              {config.flatMap((section, sIdx) =>
                section.items.map((item, iIdx) => {
                  if (item.component) {
                    return (
                      <div key={`${sIdx}-${iIdx}`} className="shrink-0">
                        {item.component}
                      </div>
                    )
                  }
                  const isActive = item.isActive !== undefined ? item.isActive : isRouteActive(pathname, item.href, searchParams, allPaths)
                  const hasChildren = Boolean(item.children?.length)
                  const isChildActive = hasChildren && hasActiveDescendant(item, pathname, searchParams, allPaths)
                  const isPillActive = isActive || isChildActive
                  if (hasChildren && item.children) {
                    return (
                      <Dropdown key={`${sIdx}-${iIdx}`}>
                        <DropdownTrigger
                          variant="ghost"
                          size="s"
                          className={cn(
                            "gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold flex shrink-0 cursor-pointer items-center whitespace-nowrap transition-all duration-200",
                            isPillActive ? "font-bold shadow-xs border border-primary/40 bg-primary/15 text-primary ring-1 ring-primary/20" : "border border-transparent text-grey hover:bg-accent/60 hover:text-foreground"
                          )}
                        >
                          {item.icon}
                          <span>{item.label}</span>
                          <IconChevronDown className="size-3.5 opacity-60" />
                        </DropdownTrigger>
                        <DropdownContent side={isBottom ? "top" : "bottom"} align="start" offset={8}>
                          {renderHorizontalSubDropdowns(item.children, pathname, searchParams, allPaths, (child) => {
                            if (child.onClick) {
                              child.onClick({ preventDefault: () => undefined } as unknown as React.MouseEvent)
                            } else if (child.href) {
                              router.push(child.href)
                            }
                          })}
                        </DropdownContent>
                      </Dropdown>
                    )
                  }
                  return (
                    <Button
                      key={`${sIdx}-${iIdx}`}
                      variant="ghost"
                      size="s"
                      className={cn(
                        "gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold flex shrink-0 cursor-pointer items-center whitespace-nowrap transition-all duration-200",
                        isPillActive ? "font-bold shadow-xs border border-primary/40 bg-primary/15 text-primary ring-1 ring-primary/20" : "border border-transparent text-grey hover:bg-accent/60 hover:text-foreground"
                      )}
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Button>
                  )
                })
              )}
            </div>
          </nav>
        </div>
        {footer ? <div className="flex w-[240px] shrink-0 justify-end">{footer}</div> : null}
      </Sidebar>
    )
  }

  return (
    <Sidebar position={position} variant={variant} className={className}>
      {header ? <SidebarHeader>{header}</SidebarHeader> : null}
      <SidebarContent>
        {config.map((section, sIdx) => {
          const isPhoneSection = section.section.trim().toLowerCase() === "#$phone"
          const showLabel = Boolean(section.section.trim()) && !isPhoneSection
          return (
          <SidebarGroup key={`${section.dataKey ?? section.section}-${sIdx}`}>
            {showLabel || section.leftIcon || section.icon || section.rightIcon ? (
              <SidebarGroupLabel className="gap-1.5">
                <span className="min-w-0 gap-1.5 flex items-center">
                  {renderSectionIcon(section.leftIcon ?? section.icon)}
                  {showLabel ? <span className="truncate">{section.section}</span> : null}
                </span>
                {section.rightIcon ? <span className="ms-auto flex shrink-0 items-center">{renderSectionIcon(section.rightIcon)}</span> : null}
              </SidebarGroupLabel>
            ) : null}
            <SidebarMenu>
              {section.items.map((item, iIdx) => {
                if (item.component) return <SidebarMenuItem key={iIdx}>{item.component}</SidebarMenuItem>
                const key = `${section.dataKey ?? section.section}:${item.dataKey ?? item.label}:${iIdx}`
                const isActive = item.isActive !== undefined ? item.isActive : isRouteActive(pathname, item.href, searchParams, allPaths)
                const hasChildren = Boolean(item.children?.length)
                const isDescActive = hasChildren && hasActiveDescendant(item, pathname, searchParams, allPaths)
                const isOpen = openItems[key] !== undefined ? openItems[key] : isActive || isDescActive
                const badgeText = formatBadge(item.badge)

                return (
                  <SidebarMenuItem key={iIdx}>
                    <SidebarMenuButton
                      href={item.href}
                      isActive={isActive}
                      onClick={(e: React.MouseEvent) => {
                        if (hasChildren) {
                          if (item.onClick || item.href) {
                            handleNavClick(e, item)
                          } else {
                            toggleItem(key)
                          }
                        } else {
                          handleNavClick(e, item)
                        }
                      }}
                    >
                      <span className="min-w-0 gap-2 flex flex-1 items-center">
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </span>
                      {badgeText ? <Badge variant="secondary">{badgeText}</Badge> : null}
                      {hasChildren ? <IconChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} /> : null}
                    </SidebarMenuButton>
                    {hasChildren && item.children && isOpen ? renderVerticalSubMenu(item.children, key, pathname, searchParams, allPaths, openItems, toggleItem, handleNavClick) : null}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
          )
        })}
      </SidebarContent>
      {footer ? <SidebarFooter>{footer}</SidebarFooter> : null}
    </Sidebar>
  )
}
