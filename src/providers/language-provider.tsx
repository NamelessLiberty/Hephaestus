"use client"

import * as React from "react"
import { NextIntlClientProvider, useFormatter, useLocale, useMessages, useNow, useTimeZone, useTranslations } from "next-intl"

import {
  DEFAULT_HEPHAESTUS_MESSAGES,
  getLoadedLocaleMessages,
  getLocaleDirection,
  loadLocaleMessages,
  lookupDefaultMessage,
  mergeMessages,
} from "../lib/i18n-defaults"

export const DEFAULT_LOCALE = "en"

interface HephaestusLocaleContextValue {
  locale: string
  dir: "ltr" | "rtl"
  isRtl: boolean
  isLoadingMessages: boolean
}

const HephaestusLocaleContext = React.createContext<HephaestusLocaleContextValue>({
  locale: DEFAULT_LOCALE,
  dir: "ltr",
  isRtl: false,
  isLoadingMessages: false,
})

export type LanguageProviderProps = React.ComponentProps<typeof NextIntlClientProvider> & {
  /** Optional explicit text direction override. Defaults to locale-derived `"ltr"` or `"rtl"`. */
  dir?: "ltr" | "rtl"
  /** When true, syncs `document.documentElement.dir` and `.lang` with the active locale. Defaults to `false`. */
  syncDocumentDir?: boolean
  /** Lazy-loads `locales/<isoCode>.json` on demand when `locale` changes. Defaults to `true`. */
  autoLoadLocale?: boolean
}

/**
 * Internationalization provider wrapping `NextIntlClientProvider` with lazy-loaded
 * `locales/<isoCode>.json` message bundles (under `hephaestus.*`) and automatic `ltr`/`rtl` handling.
 */
export function LanguageProvider({
  locale = DEFAULT_LOCALE,
  messages,
  timeZone = "UTC",
  dir,
  syncDocumentDir = false,
  autoLoadLocale = true,
  children,
  ...props
}: LanguageProviderProps) {
  const resolvedDir = dir ?? getLocaleDirection(locale)
  const [loadedBundle, setLoadedBundle] = React.useState<Record<string, unknown>>(
    () => getLoadedLocaleMessages(locale) ?? { hephaestus: DEFAULT_HEPHAESTUS_MESSAGES }
  )
  const [isLoadingMessages, setIsLoadingMessages] = React.useState(false)

  React.useEffect(() => {
    if (!autoLoadLocale) return
    const cached = getLoadedLocaleMessages(locale)
    if (cached) {
      setLoadedBundle(cached)
      setIsLoadingMessages(false)
      return
    }
    let cancelled = false
    setIsLoadingMessages(true)
    void loadLocaleMessages(locale).then((bundle) => {
      if (cancelled) return
      setLoadedBundle(bundle)
      setIsLoadingMessages(false)
    })
    return () => {
      cancelled = true
    }
  }, [autoLoadLocale, locale])

  const mergedMessages = React.useMemo(
    () =>
      mergeMessages(
        loadedBundle,
        messages as Record<string, unknown> | undefined
      ),
    [loadedBundle, messages]
  )

  React.useEffect(() => {
    if (!syncDocumentDir || typeof document === "undefined") return
    document.documentElement.dir = resolvedDir
    document.documentElement.lang = locale
  }, [resolvedDir, locale, syncDocumentDir])

  const contextValue = React.useMemo<HephaestusLocaleContextValue>(
    () => ({ locale, dir: resolvedDir, isRtl: resolvedDir === "rtl", isLoadingMessages }),
    [locale, resolvedDir, isLoadingMessages]
  )

  return (
    <HephaestusLocaleContext.Provider value={contextValue}>
      <NextIntlClientProvider locale={locale} timeZone={timeZone} messages={mergedMessages} {...props}>
        {children}
      </NextIntlClientProvider>
    </HephaestusLocaleContext.Provider>
  )
}

/**
 * Reads Hephaestus locale direction (`ltr`/`rtl`). Safe outside {@link LanguageProvider}.
 */
export function useLocaleDirection(): HephaestusLocaleContextValue {
  return React.useContext(HephaestusLocaleContext)
}

type TranslateValues = Record<string, string | number | Date>

function useSafeIntlLocale(): string {
  try {
    return useLocale()
  } catch {
    return DEFAULT_LOCALE
  }
}

function useSafeHephaestusTranslator() {
  try {
    const translator = useTranslations("hephaestus")
    return (key: string, values?: TranslateValues): string => {
      try {
        return translator(key as Parameters<typeof translator>[0], values as Parameters<typeof translator>[1])
      } catch {
        return lookupDefaultMessage(key, values as Record<string, string | number>)
      }
    }
  } catch {
    return (key: string, values?: TranslateValues): string => lookupDefaultMessage(key, values as Record<string, string | number>)
  }
}

/**
 * Translation hook for Hephaestus components. Uses `next-intl` when wrapped in
 * {@link LanguageProvider} and gracefully falls back to English defaults otherwise.
 */
export function useHephaestusI18n() {
  const ctx = React.useContext(HephaestusLocaleContext)
  const intlLocale = useSafeIntlLocale()
  const t = useSafeHephaestusTranslator()
  const locale = ctx.locale || intlLocale || DEFAULT_LOCALE
  const dir = ctx.dir ?? getLocaleDirection(locale)

  return {
    t,
    locale,
    dir,
    isRtl: dir === "rtl",
    isLoadingMessages: ctx.isLoadingMessages,
  }
}

export { getLocaleDirection, useFormatter, useLocale, useMessages, useNow, useTimeZone, useTranslations }
