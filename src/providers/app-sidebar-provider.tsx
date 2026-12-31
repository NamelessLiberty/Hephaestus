"use client"

import * as React from "react"
import { readSharedPreference, writeSharedCookie } from "../lib/shared-cookie"
import { SidebarProvider as BaseSidebarProvider } from "./sidebar-provider"
import type { SidebarPosition } from "./sidebar-provider"

export interface SidebarItemChild {
  dataKey?: string
  label: string
  href?: string
  icon?: React.ReactNode
  badge?: string | number
  isActive?: boolean
  preventRedirect?: boolean
  onClick?: (e: React.MouseEvent) => void
  component?: React.ReactNode
  children?: SidebarItemChild[]
}

export type SidebarItem = SidebarItemChild

export type SidebarSectionIcon = React.ReactNode | { src: string; alt?: string; className?: string }

export interface AppSidebarSection {
  dataKey?: string
  section: string
  icon?: SidebarSectionIcon
  leftIcon?: SidebarSectionIcon
  rightIcon?: SidebarSectionIcon
  items: SidebarItem[]
}

export type AppSidebarConfig = AppSidebarSection[]

export interface AppSidebarContextValue {
  /** Currently visible config (active override if any, otherwise base app config). */
  sidebarConfig: AppSidebarConfig
  /** Updates the base app sidebar config (safe while overrides like SettingsSheet are open). */
  setSidebarConfig: (config: AppSidebarConfig | ((prev: AppSidebarConfig) => AppSidebarConfig)) => void
  /** Sets or clears a named temporary sidebar override without discarding base updates. */
  setSidebarOverride: (id: string, config: AppSidebarConfig | null) => void
  position: SidebarPosition
  setPosition: (pos: SidebarPosition) => void
  getSection: (sectionName: string) => AppSidebarSection | undefined
  getItem: (sectionName: string, itemLabel: string) => SidebarItem | undefined
  getChild: (sectionName: string, parentLabel: string, childLabel: string) => SidebarItemChild | undefined
  insertSection: (section: AppSidebarSection, position?: number) => void
  insertItem: (sectionName: string, item: SidebarItem, position?: number) => void
  insertChild: (sectionName: string, parentLabel: string, child: SidebarItemChild, position?: number) => void
  removeSection: (sectionName: string) => void
  removeItem: (sectionName: string, itemLabel: string) => void
  removeChild: (sectionName: string, parentLabel: string, childLabel: string) => void
  updateBadge: (sectionName: string, itemLabel: string, badge: string | number) => void
  updateChildBadge: (sectionName: string, parentLabel: string, childLabel: string, badge: string | number) => void
}

const DEFAULT_STORAGE_KEY = "hephaestus-sidebar-position"
const POSITION_EVENT_NAME = "hephaestus-sidebar-position-changed"
const VALID_POSITIONS: readonly SidebarPosition[] = ["left", "right", "top", "bottom"]

export const AppSidebarNavigationContext = React.createContext<AppSidebarContextValue | undefined>(undefined)

export interface AppSidebarProviderProps extends Omit<React.ComponentProps<typeof BaseSidebarProvider>, "defaultOpen" | "defaultPosition" | "initialConfig"> {
  children: React.ReactNode
  initialConfig?: AppSidebarConfig
  defaultPosition?: SidebarPosition
  defaultOpen?: boolean
  storageKey?: string
}

function matchesKey(target: { dataKey?: string; label?: string; section?: string }, name: string): boolean {
  return target.dataKey === name || target.label === name || target.section === name
}

export function AppSidebarProvider({ children, initialConfig = [], defaultPosition = "left", storageKey = DEFAULT_STORAGE_KEY, defaultOpen = true, ...sidebarProps }: AppSidebarProviderProps) {
  const [baseConfig, setBaseConfig] = React.useState<AppSidebarConfig>(initialConfig)
  const [overrides, setOverrides] = React.useState<Array<{ id: string; config: AppSidebarConfig }>>([])
  const [position, setPositionState] = React.useState<SidebarPosition>(defaultPosition)

  const setSidebarConfig = React.useCallback((config: AppSidebarConfig | ((prev: AppSidebarConfig) => AppSidebarConfig)) => {
    setBaseConfig(config)
  }, [])

  const setSidebarOverride = React.useCallback((id: string, config: AppSidebarConfig | null) => {
    setOverrides((prev) => {
      if (config === null) {
        return prev.some((entry) => entry.id === id) ? prev.filter((entry) => entry.id !== id) : prev
      }
      const existingIdx = prev.findIndex((entry) => entry.id === id)
      if (existingIdx >= 0) {
        const next = [...prev]
        next[existingIdx] = { id, config }
        return next
      }
      return [...prev, { id, config }]
    })
  }, [])

  const sidebarConfig = overrides.length > 0 ? overrides[overrides.length - 1]!.config : baseConfig

  React.useEffect(() => {
    setBaseConfig(initialConfig)
  }, [initialConfig])

  React.useEffect(() => {
    const stored = readSharedPreference(storageKey) as SidebarPosition | null
    if (stored && VALID_POSITIONS.includes(stored)) {
      setPositionState(stored)
    }
  }, [storageKey])

  const setPosition = React.useCallback(
    (newPos: SidebarPosition) => {
      setPositionState(newPos)
      writeSharedCookie(storageKey, newPos)
      try {
        window.dispatchEvent(new CustomEvent(POSITION_EVENT_NAME, { detail: { storageKey, pos: newPos } }))
      } catch {
        // Ignore event dispatch errors
      }
    },
    [storageKey]
  )

  React.useEffect(() => {
    const handlePosEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ storageKey: string; pos: SidebarPosition }>).detail
      if (detail && detail.storageKey === storageKey) {
        setPositionState(detail.pos)
      }
    }
    window.addEventListener(POSITION_EVENT_NAME, handlePosEvent)
    return () => window.removeEventListener(POSITION_EVENT_NAME, handlePosEvent)
  }, [storageKey])

  const getSection = React.useCallback((sectionName: string) => baseConfig.find((s) => matchesKey(s, sectionName)), [baseConfig])
  const getItem = React.useCallback((sectionName: string, itemLabel: string) => getSection(sectionName)?.items.find((i) => matchesKey(i, itemLabel)), [getSection])
  const getChild = React.useCallback((sectionName: string, parentLabel: string, childLabel: string) => getItem(sectionName, parentLabel)?.children?.find((c) => matchesKey(c, childLabel)), [getItem])

  const insertSection = React.useCallback((section: AppSidebarSection, insertPosition = 0) => {
    setSidebarConfig((prev) => {
      const next = [...prev]
      next.splice(insertPosition, 0, section)
      return next
    })
  }, [])

  const insertItem = React.useCallback((sectionName: string, item: SidebarItem, insertPosition?: number) => {
    setSidebarConfig((prev) =>
      prev.map((sec) => {
        if (!matchesKey(sec, sectionName)) return sec
        const items = [...sec.items]
        items.splice(insertPosition ?? items.length, 0, item)
        return { ...sec, items }
      })
    )
  }, [])

  const insertChild = React.useCallback((sectionName: string, parentLabel: string, child: SidebarItemChild, insertPosition?: number) => {
    setSidebarConfig((prev) =>
      prev.map((sec) => {
        if (!matchesKey(sec, sectionName)) return sec
        return {
          ...sec,
          items: sec.items.map((item) => {
            if (!matchesKey(item, parentLabel)) return item
            const childrenList = [...(item.children ?? [])]
            childrenList.splice(insertPosition ?? childrenList.length, 0, child)
            return { ...item, children: childrenList }
          }),
        }
      })
    )
  }, [])

  const removeSection = React.useCallback((sectionName: string) => {
    setSidebarConfig((prev) => prev.filter((sec) => !matchesKey(sec, sectionName)))
  }, [])

  const removeItem = React.useCallback((sectionName: string, itemLabel: string) => {
    setSidebarConfig((prev) => prev.map((sec) => (matchesKey(sec, sectionName) ? { ...sec, items: sec.items.filter((i) => !matchesKey(i, itemLabel)) } : sec)))
  }, [])

  const removeChild = React.useCallback((sectionName: string, parentLabel: string, childLabel: string) => {
    setSidebarConfig((prev) =>
      prev.map((sec) => {
        if (!matchesKey(sec, sectionName)) return sec
        return {
          ...sec,
          items: sec.items.map((item) => (matchesKey(item, parentLabel) ? { ...item, children: item.children?.filter((c) => !matchesKey(c, childLabel)) } : item)),
        }
      })
    )
  }, [])

  const updateBadge = React.useCallback((sectionName: string, itemLabel: string, badge: string | number) => {
    setSidebarConfig((prev) => prev.map((sec) => (matchesKey(sec, sectionName) ? { ...sec, items: sec.items.map((i) => (matchesKey(i, itemLabel) ? { ...i, badge } : i)) } : sec)))
  }, [])

  const updateChildBadge = React.useCallback((sectionName: string, parentLabel: string, childLabel: string, badge: string | number) => {
    setSidebarConfig((prev) =>
      prev.map((sec) => {
        if (!matchesKey(sec, sectionName)) return sec
        return {
          ...sec,
          items: sec.items.map((item) => (matchesKey(item, parentLabel) ? { ...item, children: item.children?.map((c) => (matchesKey(c, childLabel) ? { ...c, badge } : c)) } : item)),
        }
      })
    )
  }, [])

  const value = React.useMemo<AppSidebarContextValue>(
    () => ({
      sidebarConfig,
      setSidebarConfig,
      setSidebarOverride,
      position,
      setPosition,
      getSection,
      getItem,
      getChild,
      insertSection,
      insertItem,
      insertChild,
      removeSection,
      removeItem,
      removeChild,
      updateBadge,
      updateChildBadge,
    }),
    [sidebarConfig, setSidebarConfig, setSidebarOverride, position, setPosition, getSection, getItem, getChild, insertSection, insertItem, insertChild, removeSection, removeItem, removeChild, updateBadge, updateChildBadge]
  )

  return (
    <AppSidebarNavigationContext.Provider value={value}>
      <BaseSidebarProvider defaultOpen={defaultOpen} position={position} onPositionChange={setPosition} {...sidebarProps}>
        {children}
      </BaseSidebarProvider>
    </AppSidebarNavigationContext.Provider>
  )
}

export function useAppSidebar(): AppSidebarContextValue {
  const ctx = React.useContext(AppSidebarNavigationContext)
  if (!ctx) {
    throw new Error("useAppSidebar must be used within an AppSidebarProvider")
  }
  return ctx
}
