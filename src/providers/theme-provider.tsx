"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

export const HEPHAESTUS_THEMES = [
  "dark",
  "light",
  "amoled",
  "catppuccin-mocha",
  "catppuccin-latte",
  "tokyo-night",
  "nord",
  "dracula",
  "sepia",
  "snow-storm",
] as const
export const DEFAULT_HEPHAESTUS_THEME = "dark"

export type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>

/**
 * Theme provider configured for Hephaestus themes (`dark`, `light`, `amoled`), defaulting to `"amoled"`.
 */
export function ThemeProvider({
  attribute = "data-theme",
  defaultTheme = DEFAULT_HEPHAESTUS_THEME,
  themes = [...HEPHAESTUS_THEMES],
  enableSystem = false,
  disableTransitionOnChange = true,
  children,
  ...props
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute={attribute}
      defaultTheme={defaultTheme}
      themes={themes}
      enableSystem={enableSystem}
      disableTransitionOnChange={disableTransitionOnChange}
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}

export { useTheme }
