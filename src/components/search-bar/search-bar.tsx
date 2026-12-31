"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"
import { IconSearch, IconX } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import {
  createSearchBarTokenId,
  parseSearchBarQuery,
  serializeSearchBarQuery,
  type SearchBarParam,
  type SearchBarToken,
} from "./search-bar-utils"

export const searchBarVariants = cva(
  [
    "group/search-bar relative flex w-full min-w-0 flex-wrap items-center gap-1.5",
    "border border-(--border) bg-(--surface)/80 text-foreground transition-colors",
    "focus-within:border-primary focus-within:bg-(--surface)",
  ].join(" "),
  {
    variants: {
      size: {
        m: "min-h-10 rounded-xl px-2.5 py-1.5 text-sm",
        l: "min-h-13 rounded-2xl px-3.5 py-2 text-sm sm:min-h-14 sm:text-base",
      },
    },
    defaultVariants: {
      size: "m",
    },
  },
)

export interface SearchBarProps extends VariantProps<typeof searchBarVariants> {
  /** Controlled serialized query string (e.g. `"anime site:myanimelist.net"`). */
  value: string
  /** Called whenever the serialized query changes (including param edits). */
  onChange?: (nextQuery: string) => void
  /** Called when the user submits the query (Enter or submit button). */
  onSubmit: (query: string) => void
  /** Configurable structured parameters rendered as Discord slash-command boxes. */
  params?: readonly SearchBarParam[]
  /** Optional live search suggestions rendered in the frosted portal dropdown. */
  suggestions?: readonly string[]
  /** Called when a live suggestion is picked. Defaults to submitting the suggestion (keeping active params). */
  onSelectSuggestion?: (suggestion: string) => void
  /** Optional callback receiving only the free-text portion (useful for autocomplete API calls). */
  onTextChange?: (freeText: string) => void
  /** Placeholder text when empty. */
  placeholder?: string
  /** Accessible label for the search input. */
  ariaLabel?: string
  /** Accessible label for the clear button. */
  clearLabel?: string
  /** Accessible label for the submit button. */
  submitLabel?: string
  /** Auto-focus the free-text input on mount. */
  autoFocus?: boolean
  /** Render the leading search icon. Defaults to `true`. */
  showLeadingIcon?: boolean
  /** Render the trailing submit icon button. Defaults to `false`. */
  showSubmitButton?: boolean
  /** Optional extra class name for the outer wrapper. */
  className?: string
  /** Optional id for the main input. */
  id?: string
}

type DropdownItemEntry =
  | { kind: "suggestion"; value: string }
  | { kind: "param"; param: SearchBarParam }

/**
 * Reusable Discord slash-command style search bar.
 * Structured parameters (`site:`, `filetype:`, `after:`, etc.) render inline as
 * two-segment joined boxes with editable values and an active blue focus border.
 * Suggestions and parameter completions render in a portaled `.frost-heavy` dropdown.
 */
export function SearchBar({
  value,
  onChange,
  onSubmit,
  params = [],
  suggestions = [],
  onSelectSuggestion,
  onTextChange,
  placeholder,
  ariaLabel,
  clearLabel,
  submitLabel,
  autoFocus = false,
  size = "m",
  showLeadingIcon = true,
  showSubmitButton = false,
  className,
  id,
}: SearchBarProps) {
  const { t } = useHephaestusI18n()
  const resolvedPlaceholder = placeholder ?? `${t("common.search")}...`
  const resolvedAriaLabel = ariaLabel ?? t("common.search")
  const resolvedClearLabel = clearLabel ?? t("common.clear")
  const resolvedSubmitLabel = submitLabel ?? t("common.search")
  const listboxId = React.useId()

  const containerRef = React.useRef<HTMLDivElement>(null)
  const barRef = React.useRef<HTMLDivElement>(null)
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const tokenRefs = React.useRef<Map<string, HTMLInputElement>>(new Map())
  const lastEmittedRef = React.useRef<string>(value)

  const [tokens, setTokens] = React.useState<SearchBarToken[]>(() => parseSearchBarQuery(value, params).tokens)
  const [text, setText] = React.useState<string>(() => parseSearchBarQuery(value, params).text)
  const [focusedTokenId, setFocusedTokenId] = React.useState<string | null>(null)
  const [isBarFocused, setIsBarFocused] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const [dropdownRect, setDropdownRect] = React.useState<{ top: number; left: number; width: number } | null>(null)

  // Sync external `value` changes (URL navigation, Advanced Search apply, etc.)
  React.useEffect(() => {
    if (value === lastEmittedRef.current) return
    lastEmittedRef.current = value
    const parsed = parseSearchBarQuery(value, params)
    setTokens(parsed.tokens)
    setText(parsed.text)
    setMenuOpen(false)
    setActiveIndex(-1)
  }, [value, params])

  const emitState = React.useCallback(
    (nextText: string, nextTokens: SearchBarToken[]) => {
      const serialized = serializeSearchBarQuery(nextText, nextTokens)
      lastEmittedRef.current = serialized
      onChange?.(serialized)
      onTextChange?.(nextText)
      return serialized
    },
    [onChange, onTextChange],
  )

  const updateRect = React.useCallback(() => {
    const el = barRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setDropdownRect({
      top: rect.bottom + (size === "l" ? 8 : 6),
      left: rect.left,
      width: rect.width,
    })
  }, [size])

  const paramMatches = React.useMemo(() => {
    if (params.length === 0) return []
    const lastWord = text.split(/\s+/).pop()?.toLowerCase() ?? ""
    if (!lastWord) return []
    return params.filter((p) => p.key.toLowerCase().startsWith(lastWord))
  }, [params, text])

  const dropdownItems = React.useMemo<DropdownItemEntry[]>(() => {
    const items: DropdownItemEntry[] = []
    for (const param of paramMatches) {
      items.push({ kind: "param", param })
    }
    for (const sug of suggestions) {
      items.push({ kind: "suggestion", value: sug })
    }
    return items
  }, [paramMatches, suggestions])

  React.useEffect(() => {
    if (!menuOpen || dropdownItems.length === 0) return
    updateRect()
    window.addEventListener("resize", updateRect)
    window.addEventListener("scroll", updateRect, true)
    return () => {
      window.removeEventListener("resize", updateRect)
      window.removeEventListener("scroll", updateRect, true)
    }
  }, [menuOpen, dropdownItems.length, updateRect])

  React.useEffect(() => {
    function handleOutside(event: MouseEvent) {
      const target = event.target as Node
      if (containerRef.current?.contains(target) || dropdownRef.current?.contains(target)) {
        return
      }
      setMenuOpen(false)
      setIsBarFocused(false)
      setFocusedTokenId(null)
    }
    document.addEventListener("mousedown", handleOutside)
    return () => document.removeEventListener("mousedown", handleOutside)
  }, [])

  const focusToken = React.useCallback((tokenId: string) => {
    requestAnimationFrame(() => {
      const el = tokenRefs.current.get(tokenId)
      if (!el) return
      el.focus()
      if (el.type === "text") {
        const len = el.value.length
        el.setSelectionRange(len, len)
      }
    })
  }, [])

  const addToken = React.useCallback(
    (param: SearchBarParam, initialValue = "", stripLastWord = false) => {
      const newToken: SearchBarToken = {
        id: createSearchBarTokenId(param.key),
        key: param.key,
        value: initialValue,
      }
      const nextTokens = [...tokens, newToken]
      let nextText = text
      if (stripLastWord) {
        const parts = text.trimEnd().split(/\s+/)
        parts.pop()
        nextText = parts.join(" ")
      }
      setTokens(nextTokens)
      setText(nextText)
      setMenuOpen(false)
      setActiveIndex(-1)
      emitState(nextText, nextTokens)
      focusToken(newToken.id)
    },
    [tokens, text, emitState, focusToken],
  )

  const updateTokenValue = React.useCallback(
    (tokenId: string, nextVal: string) => {
      const nextTokens = tokens.map((tok) => (tok.id === tokenId ? { ...tok, value: nextVal } : tok))
      setTokens(nextTokens)
      emitState(text, nextTokens)
    },
    [tokens, text, emitState],
  )

  const removeToken = React.useCallback(
    (tokenId: string, focusTarget: "prev" | "input" = "input") => {
      const idx = tokens.findIndex((tok) => tok.id === tokenId)
      const nextTokens = tokens.filter((tok) => tok.id !== tokenId)
      setTokens(nextTokens)
      emitState(text, nextTokens)
      if (focusTarget === "prev" && idx > 0) {
        const prev = nextTokens[idx - 1]
        if (prev) {
          focusToken(prev.id)
          return
        }
      }
      requestAnimationFrame(() => inputRef.current?.focus())
    },
    [tokens, text, emitState, focusToken],
  )

  const handleSubmit = React.useCallback(
    (overrideText?: string, overrideTokens?: SearchBarToken[]) => {
      const serialized = serializeSearchBarQuery(overrideText ?? text, overrideTokens ?? tokens)
      if (!serialized) return
      lastEmittedRef.current = serialized
      setMenuOpen(false)
      setActiveIndex(-1)
      onSubmit(serialized)
    },
    [text, tokens, onSubmit],
  )

  const handlePickSuggestion = React.useCallback(
    (sug: string) => {
      const parsed = parseSearchBarQuery(sug, params)
      const nextText = parsed.text
      const nextTokens = parsed.tokens.length > 0 ? parsed.tokens : tokens
      setText(nextText)
      setTokens(nextTokens)
      setMenuOpen(false)
      setActiveIndex(-1)
      setIsBarFocused(false)
      const serialized = emitState(nextText, nextTokens)
      if (onSelectSuggestion) {
        onSelectSuggestion(serialized)
      } else {
        onSubmit(serialized)
      }
    },
    [params, tokens, emitState, onSelectSuggestion, onSubmit],
  )

  const handleMainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    // Detect `param:value` typed directly into the input and promote it to a slash-command box
    if (params.length > 0) {
      const colonMatch = val.match(/(?:^|\s)([a-zA-Z0-9_-]+):(?:"([^"]*)"|(\S*))$/u)
      if (colonMatch) {
        const rawKey = colonMatch[1]!.toLowerCase()
        const param = params.find((p) => p.key.toLowerCase() === rawKey)
        if (param) {
          const before = val.slice(0, colonMatch.index ?? 0).trimEnd()
          const initialVal = colonMatch[2] ?? colonMatch[3] ?? ""
          const newToken: SearchBarToken = {
            id: createSearchBarTokenId(param.key),
            key: param.key,
            value: initialVal,
          }
          const nextTokens = [...tokens, newToken]
          setText(before)
          setTokens(nextTokens)
          setMenuOpen(false)
          setActiveIndex(-1)
          emitState(before, nextTokens)
          focusToken(newToken.id)
          return
        }
      }
    }
    setText(val)
    setMenuOpen(true)
    setActiveIndex(-1)
    emitState(val, tokens)
    updateRect()
  }

  const handleMainKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && text === "" && tokens.length > 0) {
      e.preventDefault()
      const last = tokens[tokens.length - 1]
      if (last) focusToken(last.id)
      return
    }
    if (e.key === "ArrowLeft" && (e.currentTarget.selectionStart ?? 0) === 0 && tokens.length > 0) {
      e.preventDefault()
      const last = tokens[tokens.length - 1]
      if (last) focusToken(last.id)
      return
    }
    if (menuOpen && dropdownItems.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setActiveIndex((prev) => (prev + 1) % dropdownItems.length)
        return
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setActiveIndex((prev) => (prev <= 0 ? dropdownItems.length - 1 : prev - 1))
        return
      }
      if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault()
        const picked = dropdownItems[activeIndex]
        if (!picked) return
        if (picked.kind === "param") {
          addToken(picked.param, "", true)
        } else {
          handlePickSuggestion(picked.value)
        }
        return
      }
    }
    if (e.key === "Enter") {
      e.preventDefault()
      handleSubmit()
      return
    }
    if (e.key === "Escape") {
      setMenuOpen(false)
      setActiveIndex(-1)
    }
  }

  const handleTokenKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, token: SearchBarToken, idx: number) => {
    const start = e.currentTarget.selectionStart ?? 0
    const end = e.currentTarget.selectionEnd ?? 0
    if (e.key === "Backspace" && token.value === "") {
      e.preventDefault()
      removeToken(token.id, "prev")
      return
    }
    if (e.key === "Enter") {
      e.preventDefault()
      handleSubmit()
      return
    }
    if (e.key === "ArrowLeft" && start === 0 && end === 0 && idx > 0) {
      e.preventDefault()
      const prev = tokens[idx - 1]
      if (prev) focusToken(prev.id)
      return
    }
    if (e.key === "ArrowRight" && start === token.value.length && end === token.value.length) {
      e.preventDefault()
      const next = tokens[idx + 1]
      if (next) focusToken(next.id)
      else inputRef.current?.focus()
      return
    }
    if (e.key === "Escape") {
      inputRef.current?.focus()
    }
  }

  const handleClear = () => {
    setText("")
    setTokens([])
    setMenuOpen(false)
    setActiveIndex(-1)
    emitState("", [])
    inputRef.current?.focus()
  }

  const hasContent = text.length > 0 || tokens.length > 0
  const showDropdown = isBarFocused && menuOpen && dropdownItems.length > 0 && dropdownRect !== null && typeof document !== "undefined"

  return (
    <div ref={containerRef} data-slot="search-bar" className={cn("relative w-full", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSubmit()
        }}
      >
        <div
          ref={barRef}
          onClick={(e) => {
            if (e.target === e.currentTarget) inputRef.current?.focus()
          }}
          className={searchBarVariants({ size })}
        >
          {showLeadingIcon && (
            <IconSearch
              className={cn("ms-1 shrink-0 text-muted-foreground", size === "l" ? "size-4.5" : "size-4")}
              aria-hidden="true"
            />
          )}

          {tokens.map((token, idx) => {
            const def = params.find((p) => p.key.toLowerCase() === token.key.toLowerCase())
            const isFocused = focusedTokenId === token.id
            const label = def?.label ?? token.key
            const inputType = def?.inputType ?? "text"
            const dynamicCh = Math.max(4, (token.value.length || (def?.placeholder?.length ?? 3)) + 1)

            return (
              <span
                key={token.id}
                data-slot="search-bar-param"
                data-focused={isFocused ? "true" : undefined}
                className={cn(
                  "inline-flex max-w-full items-stretch overflow-hidden rounded-(--radius-xs) border text-xs transition-colors",
                  isFocused
                    ? "border-info ring-1 ring-info/45"
                    : "border-(--border) hover:border-(--border-strong)",
                )}
              >
                <span className="flex shrink-0 items-center bg-(--surface-highest) px-2 py-1 font-mono text-[11px] font-semibold text-foreground select-none">
                  {label}
                </span>
                <span className="flex min-w-0 items-center bg-(--surface-well) px-1.5 py-0.5">
                  <input
                    ref={(node) => {
                      if (node) tokenRefs.current.set(token.id, node)
                      else tokenRefs.current.delete(token.id)
                    }}
                    type={inputType}
                    value={token.value}
                    placeholder={def?.placeholder ?? "..."}
                    aria-label={`${label} parameter`}
                    style={inputType === "text" ? { width: `${dynamicCh}ch` } : undefined}
                    className="max-w-48 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                    onFocus={() => {
                      setFocusedTokenId(token.id)
                      setIsBarFocused(true)
                      setMenuOpen(false)
                    }}
                    onBlur={() => setFocusedTokenId((curr) => (curr === token.id ? null : curr))}
                    onChange={(e) => updateTokenValue(token.id, e.target.value)}
                    onKeyDown={(e) => handleTokenKeyDown(e, token, idx)}
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => removeToken(token.id, "input")}
                    aria-label={`Remove ${label} parameter`}
                    className="ms-1 cursor-pointer rounded-xs p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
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
            aria-expanded={showDropdown}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-label={resolvedAriaLabel}
            autoFocus={autoFocus}
            value={text}
            placeholder={tokens.length === 0 ? resolvedPlaceholder : ""}
            className="min-w-28 flex-1 bg-transparent py-0.5 text-foreground placeholder:text-muted-foreground focus:outline-none"
            onFocus={() => {
              setIsBarFocused(true)
              setFocusedTokenId(null)
              if (dropdownItems.length > 0) {
                setMenuOpen(true)
                updateRect()
              }
            }}
            onChange={handleMainChange}
            onKeyDown={handleMainKeyDown}
          />

          {hasContent && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleClear}
              aria-label={resolvedClearLabel}
              className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-(--surface-well-hover) hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
            >
              <IconX className={cn(size === "l" ? "size-4" : "size-3.5")} aria-hidden="true" />
            </button>
          )}

          {showSubmitButton && (
            <button
              type="submit"
              aria-label={resolvedSubmitLabel}
              className={cn(
                "flex shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-(--surface-well-hover) hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none",
                size === "l" ? "size-9" : "size-7",
              )}
            >
              <IconSearch className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>

      {showDropdown
        ? createPortal(
            <div
              ref={dropdownRef}
              id={listboxId}
              role="listbox"
              data-slot="search-bar-dropdown"
              style={{
                position: "fixed",
                top: dropdownRect.top,
                left: dropdownRect.left,
                width: dropdownRect.width,
              }}
              className="frost-heavy materialize-enter z-[140] max-h-80 overflow-y-auto rounded-(--radius-md) p-1.5 text-start"
            >
              {dropdownItems.map((entry, idx) => {
                const isActive = idx === activeIndex
                if (entry.kind === "param") {
                  return (
                    <button
                      key={`param-${entry.param.key}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => addToken(entry.param, "", true)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-xs transition-colors",
                        isActive ? "bg-(--accent)/90 text-foreground" : "text-foreground/85 hover:bg-(--accent)/65",
                      )}
                    >
                      <span className="inline-flex shrink-0 items-center overflow-hidden rounded-(--radius-xs) border border-(--border) font-mono text-[11px] font-semibold">
                        <span className="bg-(--surface-highest) px-1.5 py-0.5 text-foreground">{entry.param.label ?? entry.param.key}</span>
                        <span className="bg-(--surface-well) px-1.5 py-0.5 text-muted-foreground">{entry.param.placeholder ?? "..."}</span>
                      </span>
                      {entry.param.description && (
                        <span className="truncate text-muted-foreground">{entry.param.description}</span>
                      )}
                    </button>
                  )
                }

                return (
                  <button
                    key={`sug-${entry.value}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handlePickSuggestion(entry.value)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-start text-sm transition-colors",
                      isActive
                        ? "bg-(--accent)/90 font-medium text-foreground"
                        : "text-foreground/85 hover:bg-(--accent)/65 hover:text-foreground",
                    )}
                  >
                    <IconSearch className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span className="truncate">{entry.value}</span>
                  </button>
                )
              })}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
