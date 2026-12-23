/**
 * First-class Intl formatting registry for Hephaestus:
 * - Number formats: decimal, percent, currency, unit
 * - Numbering systems: latn, arab, hanidec, deva, beng
 * - Calendar systems: gregory + all 12 alternate calendars
 */

export const NUMBER_FORMAT_STYLES = ["decimal", "percent", "currency", "unit"] as const
export type NumberFormatStyle = (typeof NUMBER_FORMAT_STYLES)[number]

export const NUMBERING_SYSTEMS = [
  { id: "latn", label: "Latin (0–9)", sample: "1234567890" },
  { id: "arab", label: "Arabic (٠–٩)", sample: "٠١٢٣٤٥٦٧٨٩" },
  { id: "hanidec", label: "Hanidec (〇–九)", sample: "一二三四五六七八九〇" },
  { id: "deva", label: "Devanagari (०–९)", sample: "०१२३४५६७८९" },
  { id: "beng", label: "Bengali (০–৯)", sample: "০১২৩৪৫৬৭৮৯" },
] as const
export type NumberingSystemId = (typeof NUMBERING_SYSTEMS)[number]["id"]

export const CALENDAR_SYSTEMS = [
  { id: "gregory", label: "Gregorian", group: "preferred" },
  { id: "japanese", label: "Japanese", group: "other" },
  { id: "buddhist", label: "Buddhist", group: "other" },
  { id: "roc", label: "Taiwan", group: "other" },
  { id: "persian", label: "Persian", group: "other" },
  { id: "indian", label: "Indian", group: "other" },
  { id: "islamic-umalqura", label: "Islamic (Umm al-Qura)", group: "other" },
  { id: "islamic-civil", label: "Islamic Civil", group: "other" },
  { id: "islamic-tbla", label: "Islamic Tabular", group: "other" },
  { id: "hebrew", label: "Hebrew", group: "other" },
  { id: "coptic", label: "Coptic", group: "other" },
  { id: "ethiopic", label: "Ethiopic", group: "other" },
  { id: "ethioaa", label: "Ethiopic (Amete Alem)", group: "other" },
] as const
export type CalendarSystemId = (typeof CALENDAR_SYSTEMS)[number]["id"]

export interface FormatNumberOptions {
  locale?: string
  style?: NumberFormatStyle
  numberingSystem?: NumberingSystemId
  currency?: string
  unit?: string
  minimumFractionDigits?: number
  maximumFractionDigits?: number
}

export interface FormatDateOptions {
  locale?: string
  calendar?: CalendarSystemId
  numberingSystem?: NumberingSystemId
  dateStyle?: "full" | "long" | "medium" | "short"
  year?: "numeric" | "2-digit"
  month?: "numeric" | "2-digit" | "long" | "short" | "narrow"
  day?: "numeric" | "2-digit"
}

const LEGACY_INTL_ALIASES: Record<string, string> = {
  "zh-yue": "yue",
  no: "nb",
}

function sanitizeIntlBaseLocale(locale: string): string {
  const cleaned = locale.trim().replaceAll("_", "-").split("-u-")[0] || "en"
  return LEGACY_INTL_ALIASES[cleaned.toLowerCase()] ?? cleaned
}

/**
 * Builds a BCP-47 locale tag with Unicode extension subtags (`-u-nu-` / `-u-ca-`).
 */
export function buildIntlLocale(
  locale = "en",
  options?: { numberingSystem?: NumberingSystemId; calendar?: CalendarSystemId }
): string {
  const base = sanitizeIntlBaseLocale(locale)
  const parts: string[] = []
  if (options?.calendar) parts.push(`ca-${options.calendar}`)
  if (options?.numberingSystem) parts.push(`nu-${options.numberingSystem}`)
  return parts.length > 0 ? `${base}-u-${parts.join("-")}` : base
}

/**
 * Formats a number using `Intl.NumberFormat` with decimal, percent, currency, or unit style
 * and explicit numbering system (`latn`, `arab`, `hanidec`, `deva`, `beng`).
 */
export function formatHephaestusNumber(value: number, options: FormatNumberOptions = {}): string {
  const {
    locale = "en",
    style = "decimal",
    numberingSystem = "latn",
    currency = "USD",
    unit = "kilometer",
    minimumFractionDigits,
    maximumFractionDigits,
  } = options

  const intlLocale = buildIntlLocale(locale, { numberingSystem })
  const fmtOptions: Intl.NumberFormatOptions = {
    style,
    numberingSystem,
    minimumFractionDigits,
    maximumFractionDigits,
  }
  if (style === "currency") {
    fmtOptions.currency = currency
  } else if (style === "unit") {
    fmtOptions.unit = unit
    fmtOptions.unitDisplay = "short"
  }

  try {
    return new Intl.NumberFormat(intlLocale, fmtOptions).format(value)
  } catch {
    try {
      return new Intl.NumberFormat(sanitizeIntlBaseLocale(locale), { numberingSystem }).format(value)
    } catch {
      return new Intl.NumberFormat("en", { numberingSystem }).format(value)
    }
  }
}

/**
 * Formats a date using `Intl.DateTimeFormat` with any of the 13 supported calendar systems
 * and explicit numbering system (`latn`, `arab`, `hanidec`, `deva`, `beng`).
 */
export function formatHephaestusDate(date: Date, options: FormatDateOptions = {}): string {
  const {
    locale = "en",
    calendar = "gregory",
    numberingSystem = "latn",
    dateStyle,
    year,
    month,
    day,
  } = options

  const intlLocale = buildIntlLocale(locale, { calendar, numberingSystem })
  const fmtOptions: Intl.DateTimeFormatOptions = {
    calendar,
    numberingSystem,
  }
  if (dateStyle) {
    fmtOptions.dateStyle = dateStyle
  } else {
    if (year) fmtOptions.year = year
    if (month) fmtOptions.month = month
    if (day) fmtOptions.day = day
    if (!year && !month && !day) fmtOptions.dateStyle = "medium"
  }

  try {
    return new Intl.DateTimeFormat(intlLocale, fmtOptions).format(date)
  } catch {
    try {
      return new Intl.DateTimeFormat(sanitizeIntlBaseLocale(locale), { dateStyle: "medium" }).format(date)
    } catch {
      return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date)
    }
  }
}
