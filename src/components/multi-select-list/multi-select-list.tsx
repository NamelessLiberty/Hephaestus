"use client"

import * as React from "react"

import { IconCheck } from "../../icons"
import { useLiveAnnouncer } from "../../hooks/use-live-announcer"
import { useMultiSelect } from "../../hooks/use-multi-select"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

export interface MultiSelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface MultiSelectListProps {
  options: readonly MultiSelectOption[]
  selectedKeys?: ReadonlySet<string>
  defaultSelectedKeys?: Iterable<string>
  onSelectionChange?: (keys: Set<string>) => void
  label: string
  className?: string
}

/**
 * Accessible keyboard & pointer multi-selection listbox supporting:
 * - `Space` / `Ctrl+Click` / `Cmd+Click` to toggle item
 * - `Shift+Arrow` / `Shift+Click` for contiguous range selection
 * - `Ctrl/Cmd+A` to select all enabled items
 * - `Escape` to clear selection
 * - Roving `tabIndex` and `aria-live` polite announcements
 */
export function MultiSelectList({ options, selectedKeys, defaultSelectedKeys, onSelectionChange, label, className }: MultiSelectListProps) {
  const { t } = useHephaestusI18n()
  const { announce, LiveRegion } = useLiveAnnouncer()
  const itemRefs = React.useRef<Record<string, HTMLDivElement | null>>({})

  const keys = React.useMemo(() => options.map((o) => o.value), [options])
  const disabledKeys = React.useMemo(() => new Set(options.filter((o) => o.disabled).map((o) => o.value)), [options])

  const ms = useMultiSelect({
    items: keys,
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    multiple: true,
    disabledKeys,
  })

  return (
    <div className="flex flex-col gap-1.5">
      <LiveRegion />
      <div
        role="listbox"
        aria-label={label}
        aria-multiselectable="true"
        data-slot="multi-select-list"
        className={cn("flex flex-col gap-1 rounded-(--radius-md) border border-border bg-surface p-1.5", className)}
      >
        {options.map((opt, idx) => {
          const selected = ms.isSelected(opt.value)
          const isTabStop = ms.activeKey === opt.value || (ms.activeKey === null && idx === 0)
          return (
            <div
              key={opt.value}
              ref={(el) => {
                itemRefs.current[opt.value] = el
              }}
              role="option"
              aria-selected={selected}
              aria-disabled={opt.disabled || undefined}
              tabIndex={opt.disabled ? -1 : isTabStop ? 0 : -1}
              data-value={opt.value}
              data-selected={selected ? "true" : undefined}
              onClick={(e) => {
                if (opt.disabled) return
                ms.handleItemPointer(opt.value, e)
                announce(t(selected ? "selection.toggledOff" : "selection.toggledOn", { item: opt.label }))
              }}
              onKeyDown={(e) => {
                const next = ms.handleKeyDown(opt.value, e, "vertical")
                if (next) itemRefs.current[next]?.focus()
                if (e.key === " ") {
                  announce(t(selected ? "selection.toggledOff" : "selection.toggledOn", { item: opt.label }))
                } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") {
                  announce(t("selection.allSelected", { count: keys.length - disabledKeys.size }))
                } else if (e.key === "Escape") {
                  announce(t("selection.cleared"))
                }
              }}
              className={cn(
                "touch-target pressable flex cursor-pointer items-center gap-2.5 rounded-(--radius-sm) px-3 py-2 text-start text-sm text-foreground outline-none transition-colors select-none focus-visible:shadow-(--focus-ring)",
                selected ? "bg-[color-mix(in_srgb,var(--primary)_16%,transparent)] font-medium" : "hover:bg-accent",
                opt.disabled && "cursor-not-allowed opacity-50"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-4.5 shrink-0 items-center justify-center border-0 transition-[background-color,border-radius,box-shadow] duration-200 ease-(--ease-expressive)",
                  selected ? "rounded-full bg-primary text-primary-foreground shadow-(--shadow-sm)" : "rounded-[6px] bg-(--surface-well-control)"
                )}
              >
                {selected ? <IconCheck className="size-3" /> : null}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate">{opt.label}</span>
                {opt.description ? <span className="truncate text-xs text-muted-foreground">{opt.description}</span> : null}
              </span>
            </div>
          )
        })}
      </div>
      <div className="text-xs text-muted-foreground" aria-live="polite">
        {t("common.selectedCount", { count: ms.selectedKeys.size })}
      </div>
    </div>
  )
}
