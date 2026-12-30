"use client"

import * as React from "react"
import { useMessages } from "next-intl"

import { normalizeLocaleCode } from "../lib/i18n-defaults"
import { useHephaestusI18n } from "./language-provider"

type MessageTree = Record<string, unknown>
type LocaleLoader = () => Promise<{ default?: MessageTree } & MessageTree>
type TranslateValues = Record<string, string | number | Date>

export interface CreateNamespaceI18nOptions {
  /** Top-level JSON namespace key in `<app>/locales/<isoCode>.json` (e.g. `"eleuthia"`, `"akaromi"`). */
  namespace: string
  /** Synchronously bundled English defaults for SSR and loading fallback. */
  defaultMessages: MessageTree
  /** Map of ISO locale codes to dynamic `import("../../locales/<code>.json")` loaders. */
  loaders: Record<string, LocaleLoader>
}

function getNestedValue(tree: MessageTree | undefined, path: string): string | undefined {
  if (!tree) return undefined
  let cursor: unknown = tree
  for (const segment of path.split(".")) {
    if (cursor === null || typeof cursor !== "object" || !(segment in cursor)) {
      return undefined
    }
    cursor = (cursor as Record<string, unknown>)[segment]
  }
  return typeof cursor === "string" ? cursor : undefined
}

function interpolate(template: string, values?: TranslateValues): string {
  if (!values) return template
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const val = values[key]
    return val === undefined ? match : String(val)
  })
}

function extractNamespaceTree(mod: { default?: MessageTree } & MessageTree, namespace: string): MessageTree {
  const root = mod.default && typeof mod.default === "object" ? mod.default : mod
  const nested = root[namespace]
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return nested as MessageTree
  }
  return root
}

function useSafeMessages(): MessageTree | undefined {
  try {
    return useMessages() as MessageTree | undefined
  } catch {
    return undefined
  }
}

/**
 * Creates a lazy-loaded, namespace-scoped i18n hook bound to Hephaestus's active
 * `LanguageProvider` locale so each app can own its own `locales/<isoCode>.json` folder.
 */
export function createNamespaceI18n({ namespace, defaultMessages, loaders }: CreateNamespaceI18nOptions) {
  const cache = new Map<string, MessageTree>([["en", defaultMessages]])
  const inflight = new Map<string, Promise<MessageTree>>()

  function resolveLoader(rawLocale: string): { key: string; loader?: LocaleLoader } {
    const normalized = normalizeLocaleCode(rawLocale)
    if (Object.hasOwn(loaders, normalized) && typeof loaders[normalized] === "function") {
      return { key: normalized, loader: loaders[normalized] }
    }
    const base = normalized.split("-")[0]
    if (base && Object.hasOwn(loaders, base) && typeof loaders[base] === "function") {
      return { key: base, loader: loaders[base] }
    }
    return { key: normalized, loader: undefined }
  }

  function getLoadedMessages(rawLocale: string): MessageTree | undefined {
    const { key } = resolveLoader(rawLocale)
    return cache.get(key)
  }

  async function loadLocale(rawLocale: string): Promise<MessageTree> {
    const { key, loader } = resolveLoader(rawLocale)
    const cached = cache.get(key)
    if (cached) return cached
    if (!loader) return defaultMessages

    const pending = inflight.get(key)
    if (pending) return pending

    const promise = loader()
      .then((mod) => {
        const tree = extractNamespaceTree(mod, namespace)
        cache.set(key, tree)
        inflight.delete(key)
        return tree
      })
      .catch(() => {
        inflight.delete(key)
        return defaultMessages
      })

    inflight.set(key, promise)
    return promise
  }

  function useI18n() {
    const hephaestus = useHephaestusI18n()
    const ctxMessages = useSafeMessages()
    const locale = hephaestus.locale
    const externalTree = ctxMessages && typeof ctxMessages[namespace] === "object" && ctxMessages[namespace] !== null ? (ctxMessages[namespace] as MessageTree) : undefined

    const [loadedTree, setLoadedTree] = React.useState<MessageTree>(() => getLoadedMessages(locale) ?? defaultMessages)
    const [isLoadingMessages, setIsLoadingMessages] = React.useState(false)

    React.useEffect(() => {
      if (externalTree) {
        setIsLoadingMessages(false)
        return
      }
      const cached = getLoadedMessages(locale)
      if (cached) {
        setLoadedTree(cached)
        setIsLoadingMessages(false)
        return
      }
      let cancelled = false
      setIsLoadingMessages(true)
      void loadLocale(locale).then((tree) => {
        if (cancelled) return
        setLoadedTree(tree)
        setIsLoadingMessages(false)
      })
      return () => {
        cancelled = true
      }
    }, [externalTree, locale])

    const activeTree = externalTree ?? loadedTree

    const t = React.useCallback(
      (key: string, values?: TranslateValues): string => {
        const template = getNestedValue(activeTree, key) ?? getNestedValue(defaultMessages, key) ?? key
        return interpolate(template, values)
      },
      [activeTree]
    )

    return {
      ...hephaestus,
      t,
      isLoadingMessages: hephaestus.isLoadingMessages || isLoadingMessages,
    }
  }

  return {
    namespace,
    defaultMessages,
    getLoadedMessages,
    loadLocale,
    useI18n,
  }
}
