export interface SearchBarParam {
  /** Operator prefix before `:` (e.g. `"site"`, `"filetype"`, `"after"`). */
  key: string
  /** Display label shown inside the param box header segment. */
  label?: string
  /** Short description shown in the autocomplete dropdown. */
  description?: string
  /** Placeholder shown inside the param's editable value input. */
  placeholder?: string
  /** HTML input type for the editable value. `"date"` opens a custom Hephaestus Calendar popover. */
  inputType?: "text" | "date"
}

export interface SearchBarToken {
  id: string
  key: string
  value: string
}

export type SearchBarSegment =
  | { kind: "text"; id: string; value: string }
  | { kind: "param"; id: string; key: string; value: string }

let tokenSeq = 0
export function createSearchBarTokenId(prefix: string): string {
  tokenSeq += 1
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
  }
  return `${prefix}-${Date.now()}-${tokenSeq}`
}

export function parseIsoDate(raw: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim())
  if (!m) return undefined
  const y = Number(m[1])
  const mo = Number(m[2])
  const d = Number(m[3])
  const date = new Date(y, mo - 1, d)
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return undefined
  return date
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

/**
 * Ensures the segment list always alternates `[text, param, text, param, ..., text]`
 * so users can always place the caret before, between, or after any parameter box.
 */
export function normalizeSearchBarSegments(raw: readonly SearchBarSegment[]): SearchBarSegment[] {
  const out: SearchBarSegment[] = []
  for (const seg of raw) {
    if (seg.kind === "text") {
      const prev = out[out.length - 1]
      if (prev && prev.kind === "text") {
        const joined = [prev.value, seg.value].filter(Boolean).join(" ")
        out[out.length - 1] = { ...prev, value: joined }
      } else {
        out.push(seg)
      }
    } else {
      if (out.length === 0 || out[out.length - 1]?.kind !== "text") {
        out.push({ kind: "text", id: createSearchBarTokenId("txt"), value: "" })
      }
      out.push(seg)
    }
  }
  if (out.length === 0 || out[out.length - 1]?.kind !== "text") {
    out.push({ kind: "text", id: createSearchBarTokenId("txt"), value: "" })
  }
  return out
}

/**
 * Splits a raw query string into ordered inline text + parameter segments
 * preserving exact input order (`"toronto before:2022-02-22 downtown"`).
 */
export function parseSearchBarSegments(
  rawQuery: string,
  params: readonly SearchBarParam[],
): SearchBarSegment[] {
  if (!rawQuery.trim()) {
    return [{ kind: "text", id: createSearchBarTokenId("txt"), value: rawQuery }]
  }
  if (params.length === 0) {
    return [{ kind: "text", id: createSearchBarTokenId("txt"), value: rawQuery }]
  }

  const keyMap = new Map<string, string>()
  for (const p of params) {
    keyMap.set(p.key.toLowerCase(), p.key)
  }

  const segments: SearchBarSegment[] = []
  let textBuf: string[] = []
  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ kind: "text", id: createSearchBarTokenId("txt"), value: textBuf.join(" ") })
      textBuf = []
    }
  }

  const matcher = /([a-zA-Z0-9_-]+):(?:"([^"]*)"|(\S+))|("[^"]*")|(\S+)/g
  let match: RegExpExecArray | null
  while ((match = matcher.exec(rawQuery)) !== null) {
    const rawKey = match[1]
    if (rawKey) {
      const canonical = keyMap.get(rawKey.toLowerCase())
      if (canonical) {
        flushText()
        const val = (match[2] ?? match[3] ?? "").trim()
        segments.push({ kind: "param", id: createSearchBarTokenId(canonical), key: canonical, value: val })
        continue
      }
    }
    textBuf.push(match[0])
  }
  flushText()

  return normalizeSearchBarSegments(segments)
}

/**
 * Serializes ordered inline segments back into a query string in exact order.
 */
export function serializeSearchBarSegments(segments: readonly SearchBarSegment[]): string {
  const parts: string[] = []
  for (const seg of segments) {
    if (seg.kind === "text") {
      const clean = seg.value.trim()
      if (clean) parts.push(clean)
    } else {
      const v = seg.value.trim()
      if (!v) continue
      const formatted = /\s/.test(v) ? `"${v}"` : v
      parts.push(`${seg.key}:${formatted}`)
    }
  }
  return parts.join(" ").trim()
}

export function parseSearchBarQuery(
  rawQuery: string,
  params: readonly SearchBarParam[],
): { text: string; tokens: SearchBarToken[] } {
  const segments = parseSearchBarSegments(rawQuery, params)
  const text = segments
    .filter((s): s is Extract<SearchBarSegment, { kind: "text" }> => s.kind === "text")
    .map((s) => s.value.trim())
    .filter(Boolean)
    .join(" ")
  const tokens = segments
    .filter((s): s is Extract<SearchBarSegment, { kind: "param" }> => s.kind === "param")
    .map(({ id, key, value }) => ({ id, key, value }))
  return { text, tokens }
}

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
