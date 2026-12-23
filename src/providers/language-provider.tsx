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
import { formatHephaestusDate, formatHephaestusNumber } from "../lib/intl-format"
import type { CalendarSystemId, FormatDateOptions, FormatNumberOptions, NumberFormatStyle, NumberingSystemId } from "../lib/intl-format"

export const DEFAULT_LOCALE = "en"

interface HephaestusLocaleContextValue {
  locale: string
  dir: "ltr" | "rtl"
  isRtl: boolean
  isLoadingMessages: boolean
  numberFormat: NumberFormatStyle
  numberingSystem: NumberingSystemId
  calendarSystem: CalendarSystemId
  currency: string
  unit: string
  formatNumber: (value: number, overrides?: Omit<FormatNumberOptions, "locale">) => string
  formatDate: (date: Date, overrides?: Omit<FormatDateOptions, "locale">) => string
}

const HephaestusLocaleContext = React.createContext<HephaestusLocaleContextValue>({
  locale: DEFAULT_LOCALE,
  dir: "ltr",
  isRtl: false,
  isLoadingMessages: false,
  numberFormat: "decimal",
  numberingSystem: "latn",
  calendarSystem: "gregory",
  currency: "USD",
  unit: "kilometer",
  formatNumber: (value, overrides) => formatHephaestusNumber(value, { locale: DEFAULT_LOCALE, ...overrides }),
  formatDate: (date, overrides) => formatHephaestusDate(date, { locale: DEFAULT_LOCALE, ...overrides }),
})

export type LanguageProviderProps = React.ComponentProps<typeof NextIntlClientProvider> & {
  /** Optional explicit text direction override. Defaults to locale-derived `"ltr"` or `"rtl"`. */
  dir?: "ltr" | "rtl"
  /** When true, syncs `document.documentElement.dir` and `.lang` with the active locale. Defaults to `false`. */
  syncDocumentDir?: boolean
  /** Lazy-loads `locales/<isoCode>.json` on demand when `locale` changes. Defaults to `true`. */
  autoLoadLocale?: boolean
  /** Default number format style (`decimal`, `percent`, `currency`, `unit`). Defaults to `"decimal"`. */
  numberFormat?: NumberFormatStyle
  /** Default numbering system (`latn`, `arab`, `hanidec`, `deva`, `beng`). Defaults to `"latn"`. */
  numberingSystem?: NumberingSystemId
  /** Default calendar system (all 13 supported calendars). Defaults to `"gregory"`. */
  calendarSystem?: CalendarSystemId
  /** Default ISO 4217 currency code when `numberFormat="currency"`. Defaults to `"USD"`. */
  currency?: string
  /** Default Intl unit name when `numberFormat="unit"`. Defaults to `"kilometer"`. */
  unit?: string
}

/**
 * Internationalization provider wrapping `NextIntlClientProvider` with lazy-loaded
 * `locales/<isoCode>.json` message bundles, automatic `ltr`/`rtl` handling,
 * number formatting/numbering systems, and 13 calendar systems.
 */
export function LanguageProvider({
  locale = DEFAULT_LOCALE,
  messages,
  timeZone = "UTC",
  dir,
  syncDocumentDir = false,
  autoLoadLocale = true,
  numberFormat = "decimal",
  numberingSystem = "latn",
  calendarSystem = "gregory",
  currency = "USD",
  unit = "kilometer",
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
    () => mergeMessages(loadedBundle, messages as Record<string, unknown> | undefined),
    [loadedBundle, messages]
  )

  React.useEffect(() => {
    if (!syncDocumentDir || typeof document === "undefined") return
    document.documentElement.dir = resolvedDir
    document.documentElement.lang = locale
  }, [resolvedDir, locale, syncDocumentDir])

  const formatNumber = React.useCallback(
    (value: number, overrides?: Omit<FormatNumberOptions, "locale">) =>
      formatHephaestusNumber(value, {
        locale,
        style: numberFormat,
        numberingSystem,
        currency,
        unit,
        ...overrides,
      }),
    [locale, numberFormat, numberingSystem, currency, unit]
  )

  const formatDate = React.useCallback(
    (date: Date, overrides?: Omit<FormatDateOptions, "locale">) =>
      formatHephaestusDate(date, {
        locale,
        calendar: calendarSystem,
        numberingSystem,
        ...overrides,
      }),
    [locale, calendarSystem, numberingSystem]
  )

  const contextValue = React.useMemo<HephaestusLocaleContextValue>(
    () => ({
      locale,
      dir: resolvedDir,
      isRtl: resolvedDir === "rtl",
      isLoadingMessages,
      numberFormat,
      numberingSystem,
      calendarSystem,
      currency,
      unit,
      formatNumber,
      formatDate,
    }),
    [locale, resolvedDir, isLoadingMessages, numberFormat, numberingSystem, calendarSystem, currency, unit, formatNumber, formatDate]
  )

  return (
    <HephaestusLocaleContext.Provider value={contextValue}>
      <NextIntlClientProvider locale={locale} timeZone={timeZone} messages={mergedMessages} {...props}>
        {children}
      </NextIntlClientProvider>
    </HephaestusLocaleContext.Provider>
  )
}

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
    return (key: string, values?: TranslateValues): string =>
      lookupDefaultMessage(key, values as Record<string, string | number>)
  }
}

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
    numberFormat: ctx.numberFormat,
    numberingSystem: ctx.numberingSystem,
    calendarSystem: ctx.calendarSystem,
    currency: ctx.currency,
    unit: ctx.unit,
    formatNumber: ctx.formatNumber,
    formatDate: ctx.formatDate,
  }
}

export { getLocaleDirection, useFormatter, useLocale, useMessages, useNow, useTimeZone, useTranslations }
