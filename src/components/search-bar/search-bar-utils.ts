export interface SearchBarParam {
  /** Operator prefix before `:` (e.g. `"site"`, `"filetype"`, `"after"`). */
  key: string
  /** Display label shown inside the param box header segment. */
  label?: string
  /** Short description shown in the autocomplete dropdown. */
  description?: string
  /** Placeholder shown inside the param's editable value input. */
  placeholder?: string
  /** HTML input type for the editable value (e.g. `"text"`, `"date"`). Defaults to `"text"`. */
  inputType?: "text" | "date"
}

export interface SearchBarToken {
  id: string
  key: string
  value: string
}

let tokenSeq = 0
export function createSearchBarTokenId(key: string): string {
  tokenSeq += 1
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${key}-${crypto.randomUUID().slice(0, 8)}`
  }
  return `${key}-${Date.now()}-${tokenSeq}`
}

/**
 * Splits a raw query string into free-text query + structured `key:value` parameter tokens
 * for the given `params` definitions.
 */
export function parseSearchBarQuery(
  rawQuery: string,
  params: readonly SearchBarParam[],
): { text: string; tokens: SearchBarToken[] } {
  if (!rawQuery.trim() || params.length === 0) {
    return { text: rawQuery, tokens: [] }
  }

  const keyMap = new Map<string, string>()
  for (const p of params) {
    keyMap.set(p.key.toLowerCase(), p.key)
  }

  const tokens: SearchBarToken[] = []
  const textParts: string[] = []
  // Match quoted values like key:"foo bar", unquoted key:value, or plain segments
  const matcher = /([a-zA-Z0-9_-]+):(?:"([^"]*)"|(\S+))|("[^"]*")|(\S+)/g
  let match: RegExpExecArray | null
  while ((match = matcher.exec(rawQuery)) !== null) {
    const rawKey = match[1]
    if (rawKey) {
      const canonical = keyMap.get(rawKey.toLowerCase())
      if (canonical) {
        const val = (match[2] ?? match[3] ?? "").trim()
        tokens.push({ id: `${canonical}-${tokens.length}-${val}`, key: canonical, value: val })
        continue
      }
    }
    textParts.push(match[0])
  }

  return {
    text: textParts.join(" "),
    tokens,
  }
}

/**
 * Serializes free-text query + structured parameter tokens back into a query string.
 */
export function serializeSearchBarQuery(
  text: string,
  tokens: readonly SearchBarToken[],
): string {
  const parts: string[] = []
  const cleanText = text.trim()
  if (cleanText) parts.push(cleanText)

  for (const tok of tokens) {
    const v = tok.value.trim()
    if (!v) continue
    const formatted = /\s/.test(v) ? `"${v}"` : v
    parts.push(`${tok.key}:${formatted}`)
  }

  return parts.join(" ").trim()
}
