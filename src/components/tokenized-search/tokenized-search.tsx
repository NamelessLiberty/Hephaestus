"use client"

import * as React from "react"
import { IconSearch, IconX } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

export interface SearchTokenDefinition {
  /** Token key prefix typed before `:` (e.g. `"url"`, `"name"`, `"email"`). */
  key: string
  /** Display label shown inside the pill and autocomplete menu. */
  label: string
  /** Short helper description shown in the autocomplete dropdown. */
  description?: string
  /** Placeholder shown inside the pill's editable value input. */
  placeholder?: string
}

export interface SearchTokenPill {
  id: string
  key: string
  value: string
}

export interface TokenizedSearchProps {
  /** Available structured filter definitions. */
  tokens: readonly SearchTokenDefinition[]
  /** Active structured filter pills. */
  pills: readonly SearchTokenPill[]
  /** Called whenever pills are added, edited, or removed. */
  onPillsChange: (pills: SearchTokenPill[]) => void
  /** Free-text search query outside of pills. */
  text: string
  /** Called whenever free-text query changes. */
  onTextChange: (text: string) => void
  /** Placeholder shown when there is no free text. */
  placeholder?: string
  /** Accessible label for the main search input. */
  ariaLabel?: string
  /** Optional class name for the outer container. */
  className?: string
  /** Optional id for the main text input. */
  id?: string
}

function createPillId(key: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${key}-${crypto.randomUUID().slice(0, 8)}`
  }
  return `${key}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

/**
 * Discord slash-command style tokenized search input.
 * Each parameter renders as a two-segment joined pill: darker left key segment + lighter editable value segment,
 * highlighted with a crisp blue focus border when active.
 */
export function TokenizedSearch({ tokens, pills, onPillsChange, text, onTextChange, placeholder, ariaLabel, className, id }: TokenizedSearchProps) {
  const { t } = useHephaestusI18n()
  const resolvedPlaceholder = placeholder ?? `${t("common.search")}...`
  const resolvedAriaLabel = ariaLabel ?? t("common.search")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const pillRefs = React.useRef<Map<string, HTMLInputElement>>(new Map())
  const containerRef = React.useRef<HTMLDivElement>(null)
  const listboxId = React.useId()

  const [focusedPillId, setFocusedPillId] = React.useState<string | null>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [activeOptionIdx, setActiveOptionIdx] = React.useState(0)

  const matchingTokens = React.useMemo(() => {
    const trimmed = text.trim().toLowerCase()
    if (!trimmed) return [...tokens]
    const lastWord = trimmed.split(/\s+/).pop() ?? ""
    if (!lastWord) return [...tokens]
    return tokens.filter((t) => t.key.toLowerCase().startsWith(lastWord) || t.label.toLowerCase().includes(lastWord))
  }, [text, tokens])

  const focusPill = React.useCallback((pillId: string) => {
    requestAnimationFrame(() => {
      const el = pillRefs.current.get(pillId)
      if (el) {
        el.focus()
        const len = el.value.length
        el.setSelectionRange(len, len)
      }
    })
  }, [])

  const addPill = React.useCallback(
    (token: SearchTokenDefinition, initialValue = "", stripWord = false) => {
      const newPill: SearchTokenPill = { id: createPillId(token.key), key: token.key, value: initialValue }
      onPillsChange([...pills, newPill])
      if (stripWord) {
        const parts = text.trimEnd().split(/\s+/)
        parts.pop()
        onTextChange(parts.join(" "))
      }
      setMenuOpen(false)
      setActiveOptionIdx(0)
      focusPill(newPill.id)
    },
    [focusPill, onPillsChange, onTextChange, pills, text]
  )

  const updatePillValue = React.useCallback(
    (pillId: string, value: string) => {
      onPillsChange(pills.map((p) => (p.id === pillId ? { ...p, value } : p)))
    },
    [onPillsChange, pills]
  )

  const removePill = React.useCallback(
    (pillId: string, focusTarget: "prev" | "input" = "input") => {
      const idx = pills.findIndex((p) => p.id === pillId)
      const next = pills.filter((p) => p.id !== pillId)
      onPillsChange(next)
      if (focusTarget === "prev" && idx > 0) {
        const prev = next[idx - 1]
        if (prev) {
          focusPill(prev.id)
          return
        }
      }
      requestAnimationFrame(() => inputRef.current?.focus())
    },
    [focusPill, onPillsChange, pills]
  )

  const handleMainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    const colonMatch = val.match(/(?:^|\s)([a-zA-Z0-9_-]+):(\S*)$/)
    if (colonMatch) {
      const rawKey = colonMatch[1]!.toLowerCase()
      const token = tokens.find((t) => t.key.toLowerCase() === rawKey)
      if (token) {
        const before = val.slice(0, colonMatch.index ?? 0).trimEnd()
        const initialVal = colonMatch[2] ?? ""
        onTextChange(before)
        addPill(token, initialVal, false)
        return
      }
    }
    onTextChange(val)
    setMenuOpen(true)
    setActiveOptionIdx(0)
  }

  const handleMainKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && text === "" && pills.length > 0) {
      e.preventDefault()
      const last = pills[pills.length - 1]
      if (last) focusPill(last.id)
      return
    }
    if (e.key === "ArrowLeft" && (e.currentTarget.selectionStart ?? 0) === 0 && pills.length > 0) {
      e.preventDefault()
      const last = pills[pills.length - 1]
      if (last) focusPill(last.id)
      return
    }
    if (e.key === "ArrowDown" && matchingTokens.length > 0) {
      e.preventDefault()
      setMenuOpen(true)
      setActiveOptionIdx((idx) => (idx + 1) % matchingTokens.length)
      return
    }
    if (e.key === "ArrowUp" && matchingTokens.length > 0) {
      e.preventDefault()
      setMenuOpen(true)
      setActiveOptionIdx((idx) => (idx - 1 + matchingTokens.length) % matchingTokens.length)
      return
    }
    if (e.key === "Enter" && menuOpen && matchingTokens[activeOptionIdx] && text.trim() === "") {
      e.preventDefault()
      addPill(matchingTokens[activeOptionIdx]!, "", false)
      return
    }
    if (e.key === "Escape") {
      setMenuOpen(false)
    }
  }

  const handlePillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, pill: SearchTokenPill, idx: number) => {
    const start = e.currentTarget.selectionStart ?? 0
    const end = e.currentTarget.selectionEnd ?? 0
    if (e.key === "Backspace" && pill.value === "") {
      e.preventDefault()
      removePill(pill.id, "prev")
      return
    }
    if (e.key === "Enter") {
      e.preventDefault()
      inputRef.current?.focus()
      return
    }
    if (e.key === "ArrowLeft" && start === 0 && end === 0 && idx > 0) {
      e.preventDefault()
      const prev = pills[idx - 1]
      if (prev) focusPill(prev.id)
      return
    }
    if (e.key === "ArrowRight" && start === pill.value.length && end === pill.value.length) {
      e.preventDefault()
      const next = pills[idx + 1]
      if (next) focusPill(next.id)
      else inputRef.current?.focus()
    }
  }

  const hasContent = pills.length > 0 || text.length > 0

  return (
    <div
      ref={containerRef}
      data-slot="tokenized-search"
      className={cn("relative w-full", className)}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setMenuOpen(false)
          setFocusedPillId(null)
        }
      }}
    >
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) inputRef.current?.focus()
        }}
        className="min-h-9 gap-1.5 px-2.5 py-1 text-sm flex w-full flex-wrap items-center rounded-lg border border-border bg-muted/40 transition-colors focus-within:border-primary"
      >
        <IconSearch className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />

        {pills.map((pill, idx) => {
          const def = tokens.find((t) => t.key === pill.key)
          const isFocused = focusedPillId === pill.id
          return (
            <span
              key={pill.id}
              data-slot="search-token-pill"
              data-focused={isFocused ? "true" : undefined}
              className={cn("text-xs inline-flex max-w-full items-stretch overflow-hidden rounded-md border transition-colors", isFocused ? "border-info ring-1 ring-info/40" : "border-border")}
            >
              <span className="px-2 py-0.5 font-medium flex shrink-0 items-center bg-muted font-mono text-foreground">{def?.label ?? pill.key}</span>
              <span className="min-w-0 px-1.5 py-0.5 flex items-center bg-accent/60">
                <input
                  ref={(node) => {
                    if (node) pillRefs.current.set(pill.id, node)
                    else pillRefs.current.delete(pill.id)
                  }}
                  type="text"
                  value={pill.value}
                  placeholder={def?.placeholder ?? "..."}
                  aria-label={`${def?.label ?? pill.key} filter value`}
                  style={{ width: `${Math.max(4, (pill.value.length || (def?.placeholder?.length ?? 3)) + 1)}ch` }}
                  className="max-w-44 text-xs bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                  onFocus={() => {
                    setFocusedPillId(pill.id)
                    setMenuOpen(false)
                  }}
                  onBlur={() => setFocusedPillId((curr) => (curr === pill.id ? null : curr))}
                  onChange={(e) => updatePillValue(pill.id, e.target.value)}
                  onKeyDown={(e) => handlePillKeyDown(e, pill, idx)}
                />
                <button
                  type="button"
                  onClick={() => removePill(pill.id, "input")}
                  aria-label={`Remove ${def?.label ?? pill.key} filter`}
                  className="ms-1 p-0.5 rounded-sm text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <IconX className="size-3" aria-hidden="true" />
                </button>
              </span>
            </span>
          )
        })}

        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={menuOpen && matchingTokens.length > 0}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-label={resolvedAriaLabel}
          value={text}
          placeholder={pills.length === 0 ? resolvedPlaceholder : resolvedPlaceholder}
          className="min-w-28 py-0.5 text-sm flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
          onFocus={() => {
            setFocusedPillId(null)
            setMenuOpen(true)
          }}
          onChange={handleMainChange}
          onKeyDown={handleMainKeyDown}
        />

        {hasContent && (
          <button
            type="button"
            onClick={() => {
              onPillsChange([])
              onTextChange("")
              inputRef.current?.focus()
            }}
            aria-label={t("common.clear")}
            className="rounded p-0.5 shrink-0 text-muted-foreground hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
          >
            <IconX className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {menuOpen && matchingTokens.length > 0 && (
        <ul id={listboxId} role="listbox" aria-label="Search filters" className="start-0 end-0 mt-1 max-h-56 bg-popover p-1 text-popover-foreground absolute top-full z-30 overflow-y-auto rounded-lg border border-border shadow-md">
          {matchingTokens.map((token, idx) => (
            <li
              key={token.key}
              role="option"
              aria-selected={idx === activeOptionIdx}
              onMouseDown={(e) => {
                e.preventDefault()
                addPill(token, "", Boolean(text.trim()))
              }}
              onMouseEnter={() => setActiveOptionIdx(idx)}
              className={cn("gap-2 px-2.5 py-1.5 text-xs flex cursor-pointer items-center justify-between rounded-md", idx === activeOptionIdx ? "bg-accent text-accent-foreground" : "text-foreground")}
            >
              <span className="font-semibold font-mono">{token.key}:</span>
              <span className="flex-1 truncate text-muted-foreground">{token.description ?? token.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
