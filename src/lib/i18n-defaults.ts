/**
 * Locale registry, RTL direction helpers, and on-demand lazy loader
 * for `Hephaestus/locales/<isoCode>.json`.
 * All locale keys live under `hephaestus.*`.
 */

import enLocale from "../../locales/en.json"

export const SUPPORTED_LOCALES = [
  "en",
  "en-US",
  "en-GB",
  "en-AU",
  "apc",
  "ar",
  "ar-EG",
  "be",
  "bg",
  "bho",
  "bn",
  "bs",
  "ca",
  "cs",
  "da",
  "de",
  "el",
  "eo",
  "es",
  "fa",
  "fi",
  "fr",
  "gu",
  "ha",
  "he",
  "hi",
  "hr",
  "id",
  "it",
  "ja",
  "jv",
  "ko",
  "mr",
  "ms",
  "nb",
  "nl",
  "pa",
  "pl",
  "pt",
  "ru",
  "sk",
  "sr",
  "ta",
  "te",
  "tr",
  "ur",
  "vi",
  "wuu",
  "yue",
  "zh-CN",
  "zh-TW",
  "zh-HK",
] as const
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

const RTL_LOCALE_PREFIXES = ["ar", "apc", "he", "fa", "ur", "yi", "ps", "sd", "ug", "ckb", "dv"]

export const DEFAULT_HEPHAESTUS_MESSAGES = enLocale.hephaestus
export type HephaestusMessages = typeof DEFAULT_HEPHAESTUS_MESSAGES

type Primitive = string | number | boolean | null | undefined

const LOCALE_LOADERS: Record<SupportedLocale, () => Promise<{ default: Record<string, unknown> }>> = {
  en: () => import("../../locales/en.json"),
  "en-US": () => import("../../locales/en-US.json"),
  "en-GB": () => import("../../locales/en-GB.json"),
  "en-AU": () => import("../../locales/en-AU.json"),
  apc: () => import("../../locales/apc.json"),
  ar: () => import("../../locales/ar.json"),
  "ar-EG": () => import("../../locales/ar-EG.json"),
  be: () => import("../../locales/be.json"),
  bg: () => import("../../locales/bg.json"),
  bho: () => import("../../locales/bho.json"),
  bn: () => import("../../locales/bn.json"),
  bs: () => import("../../locales/bs.json"),
  ca: () => import("../../locales/ca.json"),
  cs: () => import("../../locales/cs.json"),
  da: () => import("../../locales/da.json"),
  de: () => import("../../locales/de.json"),
  el: () => import("../../locales/el.json"),
  eo: () => import("../../locales/eo.json"),
  es: () => import("../../locales/es.json"),
  fa: () => import("../../locales/fa.json"),
  fi: () => import("../../locales/fi.json"),
  fr: () => import("../../locales/fr.json"),
  gu: () => import("../../locales/gu.json"),
  ha: () => import("../../locales/ha.json"),
  he: () => import("../../locales/he.json"),
  hi: () => import("../../locales/hi.json"),
  hr: () => import("../../locales/hr.json"),
  id: () => import("../../locales/id.json"),
  it: () => import("../../locales/it.json"),
  ja: () => import("../../locales/ja.json"),
  jv: () => import("../../locales/jv.json"),
  ko: () => import("../../locales/ko.json"),
  mr: () => import("../../locales/mr.json"),
  ms: () => import("../../locales/ms.json"),
  nb: () => import("../../locales/nb.json"),
  nl: () => import("../../locales/nl.json"),
  pa: () => import("../../locales/pa.json"),
  pl: () => import("../../locales/pl.json"),
  pt: () => import("../../locales/pt.json"),
  ru: () => import("../../locales/ru.json"),
  sk: () => import("../../locales/sk.json"),
  sr: () => import("../../locales/sr.json"),
  ta: () => import("../../locales/ta.json"),
  te: () => import("../../locales/te.json"),
  tr: () => import("../../locales/tr.json"),
  ur: () => import("../../locales/ur.json"),
  vi: () => import("../../locales/vi.json"),
  wuu: () => import("../../locales/wuu.json"),
  yue: () => import("../../locales/yue.json"),
  "zh-CN": () => import("../../locales/zh-CN.json"),
  "zh-TW": () => import("../../locales/zh-TW.json"),
  "zh-HK": () => import("../../locales/zh-HK.json"),
}

export interface LocaleVariant {
  code: SupportedLocale
  label: string
  nativeLabel: string
  flagCode: string
}

export interface LocaleGroup {
  id: string
  label: string
  nativeLabel: string
  flagCode: string
  defaultLocale: SupportedLocale
  variants: readonly LocaleVariant[]
}

export const LOCALE_GROUPS: readonly LocaleGroup[] = [
  {
    id: "en",
    label: "English",
    nativeLabel: "English",
    flagCode: "us",
    defaultLocale: "en-US",
    variants: [
      { code: "en-US", label: "American", nativeLabel: "English (US)", flagCode: "us" },
      { code: "en-GB", label: "British", nativeLabel: "English (UK)", flagCode: "gb" },
      { code: "en-AU", label: "Australian", nativeLabel: "English (AU)", flagCode: "au" },
    ],
  },
  {
    id: "zh",
    label: "Chinese",
    nativeLabel: "中文",
    flagCode: "cn",
    defaultLocale: "zh-CN",
    variants: [
      { code: "zh-CN", label: "Simplified", nativeLabel: "普通话（简体）", flagCode: "cn" },
      { code: "zh-TW", label: "Traditional", nativeLabel: "國語（繁體）", flagCode: "tw" },
      { code: "zh-HK", label: "Hong Kong", nativeLabel: "繁體中文（香港）", flagCode: "hk" },
      { code: "yue", label: "Cantonese", nativeLabel: "粵語", flagCode: "hk" },
      { code: "wuu", label: "Wu", nativeLabel: "吳語", flagCode: "cn" },
    ],
  },
  {
    id: "ar",
    label: "Arabic",
    nativeLabel: "العربية",
    flagCode: "arab",
    defaultLocale: "ar",
    variants: [
      { code: "ar", label: "Modern Standard", nativeLabel: "العربية الفصحى", flagCode: "arab" },
      { code: "ar-EG", label: "Egyptian", nativeLabel: "مصري", flagCode: "eg" },
      { code: "apc", label: "Levantine", nativeLabel: "شامي", flagCode: "lb" },
    ],
  },
  { id: "fa", label: "Persian", nativeLabel: "فارسی", flagCode: "ir", defaultLocale: "fa", variants: [{ code: "fa", label: "Iranian Persian", nativeLabel: "فارسی", flagCode: "ir" }] },
  { id: "es", label: "Spanish", nativeLabel: "Español", flagCode: "es", defaultLocale: "es", variants: [{ code: "es", label: "Spanish", nativeLabel: "Español", flagCode: "es" }] },
  { id: "hi", label: "Hindi", nativeLabel: "हिन्दी", flagCode: "in", defaultLocale: "hi", variants: [{ code: "hi", label: "Hindi", nativeLabel: "हिन्दी", flagCode: "in" }] },
  { id: "pt", label: "Portuguese", nativeLabel: "Português", flagCode: "pt", defaultLocale: "pt", variants: [{ code: "pt", label: "Portuguese", nativeLabel: "Português", flagCode: "pt" }] },
  { id: "bn", label: "Bengali", nativeLabel: "বাংলা", flagCode: "bd", defaultLocale: "bn", variants: [{ code: "bn", label: "Bengali", nativeLabel: "বাংলা", flagCode: "bd" }] },
  { id: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", flagCode: "in", defaultLocale: "pa", variants: [{ code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", flagCode: "in" }] },
  { id: "ru", label: "Russian", nativeLabel: "Русский", flagCode: "ru", defaultLocale: "ru", variants: [{ code: "ru", label: "Russian", nativeLabel: "Русский", flagCode: "ru" }] },
  { id: "ja", label: "Japanese", nativeLabel: "日本語", flagCode: "jp", defaultLocale: "ja", variants: [{ code: "ja", label: "Japanese", nativeLabel: "日本語", flagCode: "jp" }] },
  { id: "tr", label: "Turkish", nativeLabel: "Türkçe", flagCode: "tr", defaultLocale: "tr", variants: [{ code: "tr", label: "Turkish", nativeLabel: "Türkçe", flagCode: "tr" }] },
  { id: "vi", label: "Vietnamese", nativeLabel: "Tiếng Việt", flagCode: "vn", defaultLocale: "vi", variants: [{ code: "vi", label: "Vietnamese", nativeLabel: "Tiếng Việt", flagCode: "vn" }] },
  { id: "mr", label: "Marathi", nativeLabel: "मराठी", flagCode: "in", defaultLocale: "mr", variants: [{ code: "mr", label: "Marathi", nativeLabel: "मराठी", flagCode: "in" }] },
  { id: "te", label: "Telugu", nativeLabel: "తెలుగు", flagCode: "in", defaultLocale: "te", variants: [{ code: "te", label: "Telugu", nativeLabel: "తెలుగు", flagCode: "in" }] },
  { id: "ko", label: "Korean", nativeLabel: "한국어", flagCode: "kr", defaultLocale: "ko", variants: [{ code: "ko", label: "Korean", nativeLabel: "한국어", flagCode: "kr" }] },
  { id: "ta", label: "Tamil", nativeLabel: "தமிழ்", flagCode: "in", defaultLocale: "ta", variants: [{ code: "ta", label: "Tamil", nativeLabel: "தமிழ்", flagCode: "in" }] },
  { id: "ur", label: "Urdu", nativeLabel: "اردو", flagCode: "pk", defaultLocale: "ur", variants: [{ code: "ur", label: "Urdu", nativeLabel: "اردو", flagCode: "pk" }] },
  { id: "id", label: "Indonesian", nativeLabel: "Bahasa Indonesia", flagCode: "id", defaultLocale: "id", variants: [{ code: "id", label: "Indonesian", nativeLabel: "Bahasa Indonesia", flagCode: "id" }] },
  { id: "de", label: "German", nativeLabel: "Deutsch", flagCode: "de", defaultLocale: "de", variants: [{ code: "de", label: "German", nativeLabel: "Deutsch", flagCode: "de" }] },
  { id: "fr", label: "French", nativeLabel: "Français", flagCode: "fr", defaultLocale: "fr", variants: [{ code: "fr", label: "French", nativeLabel: "Français", flagCode: "fr" }] },
  { id: "jv", label: "Javanese", nativeLabel: "Basa Jawa", flagCode: "id", defaultLocale: "jv", variants: [{ code: "jv", label: "Javanese", nativeLabel: "Basa Jawa", flagCode: "id" }] },
  { id: "it", label: "Italian", nativeLabel: "Italiano", flagCode: "it", defaultLocale: "it", variants: [{ code: "it", label: "Italian", nativeLabel: "Italiano", flagCode: "it" }] },
  { id: "ha", label: "Hausa", nativeLabel: "Hausa", flagCode: "ng", defaultLocale: "ha", variants: [{ code: "ha", label: "Hausa", nativeLabel: "Hausa", flagCode: "ng" }] },
  { id: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", flagCode: "in", defaultLocale: "gu", variants: [{ code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", flagCode: "in" }] },
  { id: "bho", label: "Bhojpuri", nativeLabel: "भोजपुरी", flagCode: "in", defaultLocale: "bho", variants: [{ code: "bho", label: "Bhojpuri", nativeLabel: "भोजपुरी", flagCode: "in" }] },
  { id: "be", label: "Belarusian", nativeLabel: "Беларуская", flagCode: "by", defaultLocale: "be", variants: [{ code: "be", label: "Belarusian", nativeLabel: "Беларуская", flagCode: "by" }] },
  { id: "bs", label: "Bosnian", nativeLabel: "Bosanski", flagCode: "ba", defaultLocale: "bs", variants: [{ code: "bs", label: "Bosnian", nativeLabel: "Bosanski", flagCode: "ba" }] },
  { id: "bg", label: "Bulgarian", nativeLabel: "Български", flagCode: "bg", defaultLocale: "bg", variants: [{ code: "bg", label: "Bulgarian", nativeLabel: "Български", flagCode: "bg" }] },
  { id: "ca", label: "Catalan", nativeLabel: "Català", flagCode: "es-ct", defaultLocale: "ca", variants: [{ code: "ca", label: "Catalan", nativeLabel: "Català", flagCode: "es-ct" }] },
  { id: "hr", label: "Croatian", nativeLabel: "Hrvatski", flagCode: "hr", defaultLocale: "hr", variants: [{ code: "hr", label: "Croatian", nativeLabel: "Hrvatski", flagCode: "hr" }] },
  { id: "cs", label: "Czech", nativeLabel: "Čeština", flagCode: "cz", defaultLocale: "cs", variants: [{ code: "cs", label: "Czech", nativeLabel: "Čeština", flagCode: "cz" }] },
  { id: "da", label: "Danish", nativeLabel: "Dansk", flagCode: "dk", defaultLocale: "da", variants: [{ code: "da", label: "Danish", nativeLabel: "Dansk", flagCode: "dk" }] },
  { id: "nl", label: "Dutch", nativeLabel: "Nederlands", flagCode: "nl", defaultLocale: "nl", variants: [{ code: "nl", label: "Dutch", nativeLabel: "Nederlands", flagCode: "nl" }] },
  { id: "eo", label: "Esperanto", nativeLabel: "Esperanto", flagCode: "un", defaultLocale: "eo", variants: [{ code: "eo", label: "Esperanto", nativeLabel: "Esperanto", flagCode: "un" }] },
  { id: "fi", label: "Finnish", nativeLabel: "Suomi", flagCode: "fi", defaultLocale: "fi", variants: [{ code: "fi", label: "Finnish", nativeLabel: "Suomi", flagCode: "fi" }] },
  { id: "el", label: "Greek", nativeLabel: "Ελληνικά", flagCode: "gr", defaultLocale: "el", variants: [{ code: "el", label: "Greek", nativeLabel: "Ελληνικά", flagCode: "gr" }] },
  { id: "he", label: "Hebrew", nativeLabel: "עברית", flagCode: "il", defaultLocale: "he", variants: [{ code: "he", label: "Hebrew", nativeLabel: "עברית", flagCode: "il" }] },
  { id: "ms", label: "Malay", nativeLabel: "Bahasa Melayu", flagCode: "my", defaultLocale: "ms", variants: [{ code: "ms", label: "Malay", nativeLabel: "Bahasa Melayu", flagCode: "my" }] },
  { id: "nb", label: "Norwegian", nativeLabel: "Norsk bokmål", flagCode: "no", defaultLocale: "nb", variants: [{ code: "nb", label: "Norwegian", nativeLabel: "Norsk bokmål", flagCode: "no" }] },
  { id: "pl", label: "Polish", nativeLabel: "Polski", flagCode: "pl", defaultLocale: "pl", variants: [{ code: "pl", label: "Polish", nativeLabel: "Polski", flagCode: "pl" }] },
  { id: "sk", label: "Slovak", nativeLabel: "Slovenčina", flagCode: "sk", defaultLocale: "sk", variants: [{ code: "sk", label: "Slovak", nativeLabel: "Slovenčina", flagCode: "sk" }] },
  { id: "sr", label: "Serbian", nativeLabel: "Српски", flagCode: "rs", defaultLocale: "sr", variants: [{ code: "sr", label: "Serbian", nativeLabel: "Српски", flagCode: "rs" }] },
] as const

const CANONICAL_LOCALE_MAP = new Map<string, SupportedLocale>(SUPPORTED_LOCALES.map((code) => [code.toLowerCase(), code]))

const LOCALE_ALIASES: Record<string, SupportedLocale> = {
  no: "nb",
  "no-no": "nb",
  "nb-no": "nb",
  "ar-lb": "apc",
  "ar-sy": "apc",
  "ar-jo": "apc",
  "ar-ps": "apc",
  "zh-yue": "yue",
  "yue-hant": "yue",
  "yue-hk": "yue",
  "zh-wuu": "wuu",
  zh: "zh-CN",
  "zh-sg": "zh-CN",
  "zh-hans": "zh-CN",
  "zh-hans-cn": "zh-CN",
  "zh-hans-sg": "zh-CN",
  "zh-hant": "zh-TW",
  "zh-hant-tw": "zh-TW",
  "zh-hant-hk": "zh-HK",
  "zh-mo": "zh-HK",
  "zh-hant-mo": "zh-HK",
}

const localeCache = new Map<string, Record<string, unknown>>([["en", enLocale as Record<string, unknown>]])
const inflightLoads = new Map<string, Promise<Record<string, unknown>>>()

export function normalizeLocaleCode(locale?: string): string {
  if (!locale) return "en"
  const cleaned = locale.trim().replace(/_/g, "-")
  if (!cleaned) return "en"
  const lower = cleaned.toLowerCase()

  const exact = CANONICAL_LOCALE_MAP.get(lower)
  if (exact) return exact

  const alias = LOCALE_ALIASES[lower]
  if (alias) return alias

  const base = lower.split("-")[0] ?? "en"
  const baseAlias = LOCALE_ALIASES[base]
  if (baseAlias) return baseAlias

  return CANONICAL_LOCALE_MAP.get(base) ?? (base || "en")
}

export function getLocaleGroup(code: string): LocaleGroup {
  const normalized = normalizeLocaleCode(code)
  const byVariant = LOCALE_GROUPS.find((g) => g.variants.some((v) => v.code === normalized))
  if (byVariant) return byVariant
  const base = normalized.toLowerCase().split("-")[0] ?? "en"
  return LOCALE_GROUPS.find((g) => g.id === base) ?? LOCALE_GROUPS[0]!
}

export function getLocaleVariantLabel(code: string): string {
  const normalized = normalizeLocaleCode(code)
  const group = getLocaleGroup(normalized)
  const variant = group.variants.find((v) => v.code === normalized)
  return variant?.label ?? group.variants[0]?.label ?? group.label
}

export function getLocaleFlagCode(code: string): string {
  const normalized = normalizeLocaleCode(code)
  const group = getLocaleGroup(normalized)
  const variant = group.variants.find((v) => v.code === normalized)
  return variant?.flagCode ?? group.flagCode
}

export function getLocaleDirection(locale?: string): "ltr" | "rtl" {
  const normalized = normalizeLocaleCode(locale)
  const base = normalized.toLowerCase().split("-")[0] ?? "en"
  return RTL_LOCALE_PREFIXES.includes(base) ? "rtl" : "ltr"
}

export function getLoadedLocaleMessages(locale: string): Record<string, unknown> | undefined {
  return localeCache.get(normalizeLocaleCode(locale))
}

/**
 * Lazy-loads `locales/<isoCode>.json` on demand and caches it in memory.
 * Falls back gracefully to English defaults for unknown locale codes.
 */
export async function loadLocaleMessages(locale: string): Promise<Record<string, unknown>> {
  const code = normalizeLocaleCode(locale)
  const cached = localeCache.get(code)
  if (cached) return cached

  const existingPromise = inflightLoads.get(code)
  if (existingPromise) return existingPromise

  const loader = Object.hasOwn(LOCALE_LOADERS, code) ? LOCALE_LOADERS[code as SupportedLocale] : undefined
  if (typeof loader !== "function") {
    return enLocale as Record<string, unknown>
  }

  const promise = loader()
    .then((mod) => {
      const data = (mod.default ?? mod) as Record<string, unknown>
      const merged = mergeMessages(enLocale as Record<string, unknown>, data)
      localeCache.set(code, merged)
      inflightLoads.delete(code)
      return merged
    })
    .catch(() => {
      inflightLoads.delete(code)
      return enLocale as Record<string, unknown>
    })

  inflightLoads.set(code, promise)
  return promise
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function mergeMessages(base: Record<string, unknown>, override?: Record<string, unknown>): Record<string, unknown> {
  if (!override) return { ...base }
  const result: Record<string, unknown> = { ...base }
  for (const [key, value] of Object.entries(override)) {
    const existing = result[key]
    if (isRecord(existing) && isRecord(value)) {
      result[key] = mergeMessages(existing, value)
    } else if (value !== undefined) {
      result[key] = value
    }
  }
  return result
}

export function lookupDefaultMessage(path: string, values?: Record<string, Primitive>): string {
  const parts = path.split(".")
  let cursor: unknown = DEFAULT_HEPHAESTUS_MESSAGES
  for (const part of parts) {
    if (!isRecord(cursor) || !(part in cursor)) return path
    cursor = cursor[part]
  }
  if (typeof cursor !== "string") return path
  if (!values) return cursor
  return cursor.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""))
}
