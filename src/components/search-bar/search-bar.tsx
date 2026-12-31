"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"
import { IconCalendar, IconSearch, IconX } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Calendar } from "../calendar/calendar"
import { Tooltip } from "../tooltip/tooltip"
import { TooltipContent } from "../tooltip/tooltip-content"
import { TooltipTrigger } from "../tooltip/tooltip-trigger"
import {
  createSearchBarTokenId,
  formatIsoDate,
  normalizeSearchBarSegments,
  parseIsoDate,
  parseSearchBarSegments,
  serializeSearchBarSegments,
  type SearchBarParam,
  type SearchBarSegment,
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
        l: "min-h-12 rounded-2xl px-3.5 py-2 text-sm sm:min-h-14 sm:text-base",
      },
    },
    defaultVariants: {
      size: "m",
    },
  },
)

export interface SearchBarProps extends VariantProps<typeof searchBarVariants> {
  /** Controlled serialized query string (e.g. `"toronto before:2022-02-22 downtown"`). */
  value: string
  /** Called whenever the serialized query changes (preserving exact inline order). */
  onChange?: (nextQuery: string) => void
  /** Called when the user submits the query (Enter or submit button). */
  onSubmit: (query: string) => void
  /** Configurable structured parameters rendered inline as Discord slash-command boxes. */
  params?: readonly SearchBarParam[]
  /** Optional live search suggestions rendered in the frosted portal dropdown. */
  suggestions?: readonly string[]
  /** Called when a live suggestion is picked. Defaults to submitting the suggestion. */
  onSelectSuggestion?: (suggestion: string) => void
  /** Optional callback receiving the combined free-text portion (for autocomplete API calls). */
  onTextChange?: (freeText: string) => void
  /** Placeholder text when empty. */
  placeholder?: string
  /** Accessible label for the search input. */
  ariaLabel?: string
  /** Accessible label and tooltip for the clear button. */
  clearLabel?: string
  /** Accessible label and tooltip for the submit button. */
  submitLabel?: string
  /** Auto-focus the trailing text input on mount. */
  autoFocus?: boolean
  /** Render the leading search icon. Defaults to `true`. */
  showLeadingIcon?: boolean
  /** Render the trailing submit icon button. Defaults to `false`. */
  showSubmitButton?: boolean
  /** Optional extra class name for the outer wrapper. */
  className?: string
  /** Optional id for the last text input. */
  id?: string
}

type DropdownItemEntry =
  | { kind: "suggestion"; value: string }
  | { kind: "param"; param: SearchBarParam }

function getFreeText(segments: readonly SearchBarSegment[]): string {
  return segments
    .filter((s): s is Extract<SearchBarSegment, { kind: "text" }> => s.kind === "text")
    .map((s) => s.value)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * Reusable Discord slash-command style search bar.
 * Parameters (`site:`, `filetype:`, `before:`, `after:`, etc.) stay EXACTLY where inputted
 * inline alongside text segments, clear cleanly via Backspace (no cramped `×` buttons),
 * and open a custom frosted Hephaestus Calendar popover for `inputType="date"` parameters.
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
  const calendarRef = React.useRef<HTMLDivElement>(null)
  const segmentRefs = React.useRef<Map<string, HTMLElement>>(new Map())
  const lastEmittedRef = React.useRef<string>(value)

  const [segments, setSegments] = React.useState<SearchBarSegment[]>(() => parseSearchBarSegments(value, params))
  const [focusedSegmentId, setFocusedSegmentId] = React.useState<string | null>(null)
  const [isBarFocused, setIsBarFocused] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const [activeDateParamId, setActiveDateParamId] = React.useState<string | null>(null)
  const [dropdownRect, setDropdownRect] = React.useState<{ top: number; left: number; width: number } | null>(null)
  const [calendarRect, setCalendarRect] = React.useState<{ top: number; left: number } | null>(null)

  React.useEffect(() => {
    if (value === lastEmittedRef.current) return
    lastEmittedRef.current = value
    setSegments(parseSearchBarSegments(value, params))
    setMenuOpen(false)
    setActiveDateParamId(null)
    setActiveIndex(-1)
  }, [value, params])

  const emitSegments = React.useCallback(
    (nextSegments: SearchBarSegment[], notifyText = true) => {
      const normalized = normalizeSearchBarSegments(nextSegments)
      const serialized = serializeSearchBarSegments(normalized)
      lastEmittedRef.current = serialized
      setSegments(normalized)
      onChange?.(serialized)
      if (notifyText) {
        onTextChange?.(getFreeText(normalized))
      }
      return { normalized, serialized }
    },
    [onChange, onTextChange],
  )

  const updateDropdownRect = React.useCallback(() => {
    const el = barRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setDropdownRect({
      top: rect.bottom + (size === "l" ? 8 : 6),
      left: rect.left,
      width: rect.width,
    })
  }, [size])

  const openCalendarFor = React.useCallback((segId: string) => {
    const el = segmentRefs.current.get(segId)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const calWidth = 300
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - calWidth - 8))
    const top = Math.min(rect.bottom + 8, window.innerHeight - 360)
    setCalendarRect({ top: Math.max(8, top), left })
    setActiveDateParamId(segId)
    setMenuOpen(false)
  }, [])

  const focusedTextSegment = React.useMemo(() => {
    if (!focusedSegmentId) return null
    const found = segments.find((s) => s.id === focusedSegmentId)
    return found?.kind === "text" ? found : null
  }, [segments, focusedSegmentId])

  const paramMatches = React.useMemo(() => {
    if (params.length === 0 || !focusedTextSegment) return []
    const lastWord = focusedTextSegment.value.split(/\s+/).pop()?.toLowerCase() ?? ""
    if (!lastWord) return []
    return params.filter((p) => p.key.toLowerCase().startsWith(lastWord))
  }, [params, focusedTextSegment])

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
    updateDropdownRect()
    window.addEventListener("resize", updateDropdownRect)
    window.addEventListener("scroll", updateDropdownRect, true)
    return () => {
      window.removeEventListener("resize", updateDropdownRect)
      window.removeEventListener("scroll", updateDropdownRect, true)
    }
  }, [menuOpen, dropdownItems.length, updateDropdownRect])

  React.useEffect(() => {
    if (!activeDateParamId) return
    const handleReposition = () => {
      const el = segmentRefs.current.get(activeDateParamId)
      if (!el) return
      const rect = el.getBoundingClientRect()
      const calWidth = 300
      const left = Math.max(8, Math.min(rect.left, window.innerWidth - calWidth - 8))
      const top = Math.min(rect.bottom + 8, window.innerHeight - 360)
      setCalendarRect({ top: Math.max(8, top), left })
    }
    window.addEventListener("resize", handleReposition)
    window.addEventListener("scroll", handleReposition, true)
    return () => {
      window.removeEventListener("resize", handleReposition)
      window.removeEventListener("scroll", handleReposition, true)
    }
  }, [activeDateParamId])

  React.useEffect(() => {
    function handleOutside(event: MouseEvent) {
      const target = event.target as Node
      if (
        containerRef.current?.contains(target) ||
        dropdownRef.current?.contains(target) ||
        calendarRef.current?.contains(target) ||
        (target instanceof Element && target.closest('[data-slot="select-content"]'))
      ) {
        return
      }
      setMenuOpen(false)
      setActiveDateParamId(null)
      setIsBarFocused(false)
      setFocusedSegmentId(null)
    }
    document.addEventListener("mousedown", handleOutside)
    return () => document.removeEventListener("mousedown", handleOutside)
  }, [])

  const focusSegment = React.useCallback((segId: string, caret: "start" | "end" = "end") => {
    requestAnimationFrame(() => {
      const el = segmentRefs.current.get(segId)
      if (!el) return
      el.focus()
      if (el instanceof HTMLInputElement && el.type === "text") {
        const pos = caret === "start" ? 0 : el.value.length
        el.setSelectionRange(pos, pos)
      }
    })
  }, [])

  const removeParamAt = React.useCallback(
    (index: number) => {
      const prevSeg = segments[index - 1]
      const nextSegments = segments.filter((_, i) => i !== index)
      const { normalized } = emitSegments(nextSegments)
      setActiveDateParamId(null)
      const target = prevSeg ? normalized.find((s) => s.id === prevSeg.id) : normalized[0]
      if (target) focusSegment(target.id, "end")
    },
    [segments, emitSegments, focusSegment],
  )

  const insertParamInText = React.useCallback(
    (segIndex: number, param: SearchBarParam, initialValue: string, beforeText: string, afterText = "") => {
      const newParam: SearchBarSegment = {
        kind: "param",
        id: createSearchBarTokenId(param.key),
        key: param.key,
        value: initialValue,
      }
      const next = [...segments]
      next.splice(
        segIndex,
        1,
        { kind: "text", id: createSearchBarTokenId("txt"), value: beforeText },
        newParam,
        { kind: "text", id: createSearchBarTokenId("txt"), value: afterText },
      )
      emitSegments(next)
      setMenuOpen(false)
      setActiveIndex(-1)
      if (param.inputType === "date") {
        requestAnimationFrame(() => {
          focusSegment(newParam.id, "end")
          if (!initialValue) openCalendarFor(newParam.id)
        })
      } else {
        focusSegment(newParam.id, "end")
      }
    },
    [segments, emitSegments, focusSegment, openCalendarFor],
  )

  const handleSubmit = React.useCallback(
    (overrideSegments?: SearchBarSegment[]) => {
      const serialized = serializeSearchBarSegments(overrideSegments ?? segments)
      if (!serialized) return
      lastEmittedRef.current = serialized
      setMenuOpen(false)
      setActiveDateParamId(null)
      setActiveIndex(-1)
      onSubmit(serialized)
    },
    [segments, onSubmit],
  )

  const handlePickSuggestion = React.useCallback(
    (sug: string) => {
      const parsed = parseSearchBarSegments(sug, params)
      const { serialized } = emitSegments(parsed, false)
      setMenuOpen(false)
      setActiveIndex(-1)
      setIsBarFocused(false)
      if (onSelectSuggestion) {
        onSelectSuggestion(serialized)
      } else {
        onSubmit(serialized)
      }
    },
    [params, emitSegments, onSelectSuggestion, onSubmit],
  )

  const handleTextSegmentChange = (segIndex: number, val: string) => {
    // Promote `param:value` typed anywhere inline right at that exact position
    if (params.length > 0) {
      const colonMatch = val.match(/(?:^|\s)([a-zA-Z0-9_-]+):(?:"([^"]*)"|(\S*))$/u)
      if (colonMatch) {
        const rawKey = colonMatch[1]!.toLowerCase()
        const param = params.find((p) => p.key.toLowerCase() === rawKey)
        if (param) {
          const before = val.slice(0, colonMatch.index ?? 0).trimEnd()
          const initialVal = colonMatch[2] ?? colonMatch[3] ?? ""
          insertParamInText(segIndex, param, initialVal, before, "")
          return
        }
      }
    }
    const next = segments.map((s, i) => (i === segIndex && s.kind === "text" ? { ...s, value: val } : s))
    emitSegments(next)
    setMenuOpen(true)
    setActiveIndex(-1)
    updateDropdownRect()
  }

  const handleTextSegmentKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, segIndex: number, seg: Extract<SearchBarSegment, { kind: "text" }>) => {
    const start = e.currentTarget.selectionStart ?? 0
    const end = e.currentTarget.selectionEnd ?? 0

    if (e.key === "Backspace" && start === 0 && end === 0 && segIndex > 0) {
      const prev = segments[segIndex - 1]
      if (prev?.kind === "param") {
        e.preventDefault()
        focusSegment(prev.id, "end")
        return
      }
    }
    if (e.key === "ArrowLeft" && start === 0 && end === 0 && segIndex > 0) {
      const prev = segments[segIndex - 1]
      if (prev) {
        e.preventDefault()
        focusSegment(prev.id, "end")
        return
      }
    }
    if (e.key === "ArrowRight" && start === seg.value.length && end === seg.value.length && segIndex < segments.length - 1) {
      const next = segments[segIndex + 1]
      if (next) {
        e.preventDefault()
        focusSegment(next.id, "start")
        return
      }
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
          const parts = seg.value.trimEnd().split(/\s+/)
          parts.pop()
          insertParamInText(segIndex, picked.param, "", parts.join(" "), "")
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

  const handleParamKeyDown = (e: React.KeyboardEvent<HTMLElement>, segIndex: number, seg: Extract<SearchBarSegment, { kind: "param" }>, isDate: boolean) => {
    if (e.key === "Backspace") {
      if (isDate || seg.value === "") {
        e.preventDefault()
        removeParamAt(segIndex)
        return
      }
      const input = e.currentTarget as HTMLInputElement
      if ((input.selectionStart ?? 0) === 0 && (input.selectionEnd ?? 0) === 0) {
        e.preventDefault()
        removeParamAt(segIndex)
        return
      }
    }
    if (e.key === "Delete" && isDate) {
      e.preventDefault()
      removeParamAt(segIndex)
      return
    }
    if (e.key === "Enter") {
      e.preventDefault()
      if (isDate && !seg.value) {
        openCalendarFor(seg.id)
      } else {
        handleSubmit()
      }
      return
    }
    if (e.key === "ArrowLeft") {
      const atStart = isDate || ((e.currentTarget as HTMLInputElement).selectionStart ?? 0) === 0
      if (atStart && segIndex > 0) {
        e.preventDefault()
        focusSegment(segments[segIndex - 1]!.id, "end")
      }
      return
    }
    if (e.key === "ArrowRight") {
      const atEnd = isDate || ((e.currentTarget as HTMLInputElement).selectionStart ?? 0) === seg.value.length
      if (atEnd && segIndex < segments.length - 1) {
        e.preventDefault()
        focusSegment(segments[segIndex + 1]!.id, "start")
      }
      return
    }
    if (e.key === "Escape") {
      setActiveDateParamId(null)
      const lastSeg = segments[segments.length - 1]
      if (lastSeg) focusSegment(lastSeg.id, "end")
    }
  }

  const handleClear = () => {
    const empty: SearchBarSegment[] = [{ kind: "text", id: createSearchBarTokenId("txt"), value: "" }]
    lastEmittedRef.current = ""
    setSegments(empty)
    setMenuOpen(false)
    setActiveDateParamId(null)
    setActiveIndex(-1)
    onChange?.("")
    onTextChange?.("")
    focusSegment(empty[0]!.id, "start")
  }

  const hasContent = segments.some((s) => s.value.trim().length > 0)
  const showDropdown = isBarFocused && menuOpen && !activeDateParamId && dropdownItems.length > 0 && dropdownRect !== null && typeof document !== "undefined"
  const activeDateSegment = activeDateParamId ? segments.find((s) => s.id === activeDateParamId && s.kind === "param") : undefined
  const activeDateValue = activeDateSegment && activeDateSegment.kind === "param" ? parseIsoDate(activeDateSegment.value) : undefined
  const hasAnyParam = segments.some((s) => s.kind === "param")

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
            if (e.target === e.currentTarget) {
              const last = segments[segments.length - 1]
              if (last) focusSegment(last.id, "end")
            }
          }}
          className={searchBarVariants({ size })}
        >
          {showLeadingIcon && (
            <IconSearch
              className={cn("ms-1 shrink-0 text-muted-foreground", size === "l" ? "size-4.5" : "size-4")}
              aria-hidden="true"
            />
          )}

          {segments.map((seg, idx) => {
            if (seg.kind === "param") {
              const def = params.find((p) => p.key.toLowerCase() === seg.key.toLowerCase())
              const isFocused = focusedSegmentId === seg.id || activeDateParamId === seg.id
              const label = def?.label ?? seg.key
              const isDate = def?.inputType === "date"
              const dynamicCh = Math.max(4, (seg.value.length || (def?.placeholder?.length ?? 3)) + 1)

              return (
                <span
                  key={seg.id}
                  data-slot="search-bar-param"
                  data-focused={isFocused ? "true" : undefined}
                  className={cn(
                    "inline-flex max-w-full shrink-0 items-stretch overflow-hidden rounded-(--radius-xs) border text-xs transition-colors",
                    isFocused
                      ? "border-info ring-1 ring-info/45"
                      : "border-(--border) hover:border-(--border-strong)",
                  )}
                >
                  <span className="flex shrink-0 items-center bg-(--surface-highest) px-2 py-1 font-mono text-[11px] font-semibold text-foreground select-none">
                    {label}
                  </span>

                  {isDate ? (
                    <Tooltip delayDuration={250}>
                      <TooltipTrigger>
                        <button
                          ref={(node) => {
                            if (node) segmentRefs.current.set(seg.id, node)
                            else segmentRefs.current.delete(seg.id)
                          }}
                          type="button"
                          aria-label={`${label} date`}
                          onFocus={() => {
                            setFocusedSegmentId(seg.id)
                            setIsBarFocused(true)
                            setMenuOpen(false)
                          }}
                          onBlur={() => setFocusedSegmentId((curr) => (curr === seg.id ? null : curr))}
                          onClick={() => openCalendarFor(seg.id)}
                          onKeyDown={(e) => handleParamKeyDown(e, idx, seg, true)}
                          className="inline-flex cursor-pointer items-center gap-1.5 bg-(--surface-well) px-2 py-0.5 font-mono text-xs text-foreground transition-colors hover:bg-(--surface-well-hover) focus:outline-none"
                        >
                          <span className={cn(!seg.value && "text-muted-foreground")}>{seg.value || (def?.placeholder ?? "YYYY-MM-DD")}</span>
                          <IconCalendar className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="bottom">{def?.description ?? label}</TooltipContent>
                    </Tooltip>
                  ) : (
                    <span className="flex min-w-0 items-center bg-(--surface-well) px-2 py-0.5">
                      <input
                        ref={(node) => {
                          if (node) segmentRefs.current.set(seg.id, node)
                          else segmentRefs.current.delete(seg.id)
                        }}
                        type="text"
                        value={seg.value}
                        placeholder={def?.placeholder ?? "..."}
                        aria-label={`${label} parameter`}
                        style={{ width: `${dynamicCh}ch` }}
                        className="max-w-48 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                        onFocus={() => {
                          setFocusedSegmentId(seg.id)
                          setIsBarFocused(true)
                          setMenuOpen(false)
                          setActiveDateParamId(null)
                        }}
                        onBlur={() => setFocusedSegmentId((curr) => (curr === seg.id ? null : curr))}
                        onChange={(e) => {
                          const next = segments.map((s, i) => (i === idx && s.kind === "param" ? { ...s, value: e.target.value } : s))
                          emitSegments(next, false)
                        }}
                        onKeyDown={(e) => handleParamKeyDown(e, idx, seg, false)}
                      />
                    </span>
                  )}
                </span>
              )
            }

            const isLast = idx === segments.length - 1
            const dynamicTextWidth = Math.max(2, seg.value.length + 1)
            return (
              <input
                key={seg.id}
                ref={(node) => {
                  if (node) segmentRefs.current.set(seg.id, node)
                  else segmentRefs.current.delete(seg.id)
                }}
                id={isLast ? id : undefined}
                type="text"
                role="combobox"
                aria-expanded={showDropdown && focusedSegmentId === seg.id}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-label={resolvedAriaLabel}
                autoFocus={autoFocus && isLast}
                value={seg.value}
                placeholder={!hasAnyParam && isLast ? resolvedPlaceholder : ""}
                style={!isLast ? { width: `${dynamicTextWidth}ch` } : undefined}
                className={cn(
                  "bg-transparent py-0.5 text-foreground placeholder:text-muted-foreground focus:outline-none",
                  isLast ? "min-w-20 flex-1" : "min-w-4 shrink-0",
                )}
                onFocus={() => {
                  setFocusedSegmentId(seg.id)
                  setIsBarFocused(true)
                  setActiveDateParamId(null)
                  if (dropdownItems.length > 0) {
                    setMenuOpen(true)
                    updateDropdownRect()
                  }
                }}
                onChange={(e) => handleTextSegmentChange(idx, e.target.value)}
                onKeyDown={(e) => handleTextSegmentKeyDown(e, idx, seg)}
              />
            )
          })}

          {hasContent && (
            <Tooltip delayDuration={200}>
              <TooltipTrigger>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleClear}
                  aria-label={resolvedClearLabel}
                  className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-muted-foreground transition-colors hover:bg-(--surface-well-hover) hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <IconX className={cn(size === "l" ? "size-4" : "size-3.5")} aria-hidden="true" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">{resolvedClearLabel}</TooltipContent>
            </Tooltip>
          )}

          {showSubmitButton && (
            <Tooltip delayDuration={200}>
              <TooltipTrigger>
                <button
                  type="submit"
                  aria-label={resolvedSubmitLabel}
                  className={cn(
                    "flex shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-muted-foreground transition-colors hover:bg-(--surface-well-hover) hover:text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none",
                    size === "l" ? "size-9" : "size-7",
                  )}
                >
                  <IconSearch className="size-4" aria-hidden="true" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">{resolvedSubmitLabel}</TooltipContent>
            </Tooltip>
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
                      onClick={() => {
                        const targetIdx = Math.max(
                          0,
                          segments.findIndex((s) => s.id === focusedSegmentId && s.kind === "text"),
                        )
                        const seg = segments[targetIdx]
                        if (seg?.kind === "text") {
                          const parts = seg.value.trimEnd().split(/\s+/)
                          parts.pop()
                          insertParamInText(targetIdx, entry.param, "", parts.join(" "), "")
                        }
                      }}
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

      {activeDateParamId && calendarRect && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={calendarRef}
              data-slot="search-bar-calendar"
              style={{
                position: "fixed",
                top: calendarRect.top,
                left: calendarRect.left,
              }}
              className="z-[150]"
            >
              <Calendar
                mode="single"
                effect="frost"
                captionLayout="dropdown"
                selected={activeDateValue}
                defaultMonth={activeDateValue ?? new Date()}
                onSelect={(selected) => {
                  if (selected instanceof Date && activeDateParamId) {
                    const formatted = formatIsoDate(selected)
                    const next = segments.map((s) =>
                      s.id === activeDateParamId && s.kind === "param" ? { ...s, value: formatted } : s,
                    )
                    emitSegments(next, false)
                    setActiveDateParamId(null)
                    const last = next[next.length - 1]
                    if (last) focusSegment(last.id, "end")
                  }
                }}
              />
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
