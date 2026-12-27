"use client"

import * as React from "react"
import { readSharedPreference, writeSharedCookie } from "../lib/shared-cookie"

export const HEPHAESTUS_THEMES = ["dark", "light", "amoled", "catppuccin-mocha", "catppuccin-latte", "tokyo-night", "nord", "dracula", "sepia", "snow-storm"] as const
export const DEFAULT_HEPHAESTUS_THEME = "dark"
const DEFAULT_THEMES: string[] = [...HEPHAESTUS_THEMES]
const DEFAULT_THEME_COOKIE_KEY = "hephaestus_theme"

export interface UseThemeResult {
  theme: string | undefined
  setTheme: (theme: string | ((prev: string) => string)) => void
  resolvedTheme: string | undefined
  systemTheme: "light" | "dark" | undefined
  themes: string[]
}

const ThemeContext = React.createContext<UseThemeResult>({
  theme: DEFAULT_HEPHAESTUS_THEME,
  setTheme: () => undefined,
  resolvedTheme: DEFAULT_HEPHAESTUS_THEME,
  systemTheme: undefined,
  themes: [...HEPHAESTUS_THEMES],
})

export interface ThemeProviderProps {
  children: React.ReactNode
  attribute?: string | string[]
  defaultTheme?: string
  themes?: string[]
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
  storageKey?: string
  /** Optional explicit parent domain for the shared theme cookie (auto-derived on subdomains). */
  cookieDomain?: string
  forcedTheme?: string
  nonce?: string
}

function applyThemeAttribute(attribute: string | string[], theme: string, themes: string[]) {
  if (typeof document === "undefined") return
  const root = document.documentElement
  const attrs = Array.isArray(attribute) ? attribute : [attribute]
  for (const attr of attrs) {
    if (attr === "class") {
      root.classList.remove(...themes)
      root.classList.add(theme)
    } else {
      root.setAttribute(attr, theme)
    }
  }
}

function disableTransitionsTemporarily() {
  if (typeof document === "undefined") return () => {}
  const style = document.createElement("style")
  style.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"))
  document.head.appendChild(style)
  return () => {
    window.getComputedStyle(document.body)
    window.setTimeout(() => {
      document.head.removeChild(style)
    }, 1)
  }
}

/**
 * Pure cookie-backed theme provider shared across apps/subdomains (never writes to `localStorage`).
 */
export function ThemeProvider({
  attribute = "data-theme",
  defaultTheme = DEFAULT_HEPHAESTUS_THEME,
  themes = DEFAULT_THEMES,
  enableSystem = false,
  disableTransitionOnChange = true,
  storageKey = DEFAULT_THEME_COOKIE_KEY,
  cookieDomain,
  forcedTheme,
  children,
}: ThemeProviderProps) {
  const [themeState, setThemeState] = React.useState<string>(defaultTheme)
  const [systemTheme, setSystemTheme] = React.useState<"light" | "dark" | undefined>(undefined)

  React.useEffect(() => {
    if (typeof window === "undefined") return
    const saved = readSharedPreference(storageKey)
    if (saved && (themes.includes(saved) || saved === "system")) {
      setThemeState(saved)
    } else if (enableSystem) {
      setThemeState("system")
    }
  }, [cookieDomain, enableSystem, storageKey, themes])

  React.useEffect(() => {
    if (!enableSystem || typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const update = () => setSystemTheme(mq.matches ? "dark" : "light")
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [enableSystem])

  const activeTheme = forcedTheme ?? themeState
  const resolvedTheme = activeTheme === "system" ? (systemTheme ?? "dark") : activeTheme

  React.useEffect(() => {
    if (!resolvedTheme) return
    const restore = disableTransitionOnChange ? disableTransitionsTemporarily() : () => {}
    applyThemeAttribute(attribute, resolvedTheme, themes)
    restore()
  }, [attribute, disableTransitionOnChange, resolvedTheme, themes])

  const setTheme = React.useCallback(
    (next: string | ((prev: string) => string)) => {
      setThemeState((prev) => {
        const value = typeof next === "function" ? next(prev) : next
        writeSharedCookie(storageKey, value, { domain: cookieDomain })
        return value
      })
    },
    [cookieDomain, storageKey]
  )

  const contextValue = React.useMemo<UseThemeResult>(
    () => ({
      theme: activeTheme,
      setTheme,
      resolvedTheme,
      systemTheme,
      themes,
    }),
    [activeTheme, resolvedTheme, setTheme, systemTheme, themes]
  )

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>
}

export function useTheme(): UseThemeResult {
  return React.useContext(ThemeContext)
}
