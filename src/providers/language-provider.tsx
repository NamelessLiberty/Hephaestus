"use client"

import * as React from "react"
import { NextIntlClientProvider, useFormatter, useLocale, useMessages, useNow, useTimeZone, useTranslations } from "next-intl"

export const DEFAULT_LOCALE = "en"

export type LanguageProviderProps = React.ComponentProps<typeof NextIntlClientProvider>

/**
 * Internationalization provider wrapping `NextIntlClientProvider` with default `"en"` locale.
 */
export function LanguageProvider({ locale = DEFAULT_LOCALE, messages = {}, children, ...props }: LanguageProviderProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} {...props}>
      {children}
    </NextIntlClientProvider>
  )
}

export { useFormatter, useLocale, useMessages, useNow, useTimeZone, useTranslations }
