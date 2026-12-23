"use client"

import * as React from "react"

import { IconArrowDown, IconArrowUp, IconCheck, IconSelector } from "../../icons"
import { useLiveAnnouncer } from "../../hooks/use-live-announcer"
import { useMultiSelect } from "../../hooks/use-multi-select"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Skeleton } from "../skeleton/skeleton"

export type SortDirection = "asc" | "desc" | null

export interface DataTableColumn<T extends Record<string, unknown>> {
  key: keyof T & string
  header: React.ReactNode
  /** Accessible text name for column header (used in resize & sort ARIA labels). */
  label: string
  /** Initial width in pixels. Defaults to `180`. */
  width?: number
  minWidth?: number
  maxWidth?: number
  sortable?: boolean
  resizable?: boolean
  align?: "start" | "center" | "end"
  numeric?: boolean
  cell?: (row: T, rowIndex: number) => React.ReactNode
}

export interface DataTableProps<T extends Record<string, unknown>> {
  data: readonly T[]
  columns: readonly DataTableColumn<T>[]
  getRowId: (row: T, index: number) => string
  caption?: string
  selectable?: boolean
  selectedKeys?: ReadonlySet<string>
  onSelectionChange?: (keys: Set<string>) => void
  isLoading?: boolean
  error?: React.ReactNode
  emptyMessage?: React.ReactNode
  className?: string
  onColumnResize?: (key: string, width: number) => void
}

const DEFAULT_COL_WIDTH = 180
const DEFAULT_MIN_WIDTH = 80
const DEFAULT_MAX_WIDTH = 640
const RESIZE_STEP_PX = 16
const RESIZE_LARGE_STEP_PX = 48

/**
 * Production-grade accessible DataTable with:
 * - Semantic table markup + `tabular-nums` + sticky header with scroll-edge fade
 * - Sorting (`aria-sort`) with live announcements
 * - Keyboard & pointer multi-selection (`Space`, `Ctrl/Cmd+Click`, `Shift+Arrow`, `Ctrl/Cmd+A`, `Escape`)
 * - 1:1 Pointer AND keyboard column resizing (`role="separator"`, Arrow keys mirrored in RTL, double-click/Enter auto-fit)
 * - Loading (skeleton), empty, and error states
 * - Full i18n via `useHephaestusI18n()`
 */
export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  getRowId,
  caption,
  selectable = false,
  selectedKeys: controlledSelected,
  onSelectionChange,
  isLoading = false,
  error,
  emptyMessage,
  className,
  onColumnResize,
}: DataTableProps<T>) {
  const { t, isRtl } = useHephaestusI18n()
  const { announce, LiveRegion } = useLiveAnnouncer()
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<SortDirection>(null)
  const [widths, setWidths] = React.useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {}
    for (const col of columns) {
      initial[col.key] = col.width ?? DEFAULT_COL_WIDTH
    }
    return initial
  })
  const rowRefs = React.useRef<Record<string, HTMLTableRowElement | null>>({})
  const tableRef = React.useRef<HTMLTableElement>(null)

  const sortedData = React.useMemo(() => {
    if (!sortKey || !sortDir) return data
    const copy = [...data]
    copy.sort((a, b) => {
      const va = a[sortKey]
      const vb = b[sortKey]
      if (va === vb) return 0
      if (va === null || va === undefined) return 1
      if (vb === null || vb === undefined) return -1
      const cmp =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb), undefined, { numeric: true })
      return sortDir === "asc" ? cmp : -cmp
    })
    return copy
  }, [data, sortKey, sortDir])

  const rowIds = React.useMemo(() => sortedData.map((row, idx) => getRowId(row, idx)), [sortedData, getRowId])
  const selection = useMultiSelect({
    items: rowIds,
    selectedKeys: controlledSelected,
    onSelectionChange,
    multiple: selectable,
  })

  const setColumnWidth = React.useCallback(
    (col: DataTableColumn<T>, next: number, announceChange = false) => {
      const min = col.minWidth ?? DEFAULT_MIN_WIDTH
      const max = col.maxWidth ?? DEFAULT_MAX_WIDTH
      const clamped = Math.round(Math.max(min, Math.min(max, next)))
      setWidths((prev) => ({ ...prev, [col.key]: clamped }))
      onColumnResize?.(col.key, clamped)
      if (announceChange) {
        announce(t("table.columnResized", { column: col.label, width: clamped }), "polite")
      }
    },
    [announce, onColumnResize, t]
  )

  const handleSort = (col: DataTableColumn<T>) => {
    if (!col.sortable) return
    let nextDir: SortDirection = "asc"
    if (sortKey === col.key) {
      nextDir = sortDir === "asc" ? "desc" : sortDir === "desc" ? null : "asc"
    }
    setSortKey(nextDir ? col.key : null)
    setSortDir(nextDir)
    const msg =
      nextDir === "asc"
        ? t("table.sortAscending")
        : nextDir === "desc"
          ? t("table.sortDescending")
          : t("table.sortNone")
    announce(`${col.label}: ${msg}`, "polite")
  }

  const startPointerResize = (col: DataTableColumn<T>, e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const handle = e.currentTarget
    const startX = e.clientX
    const startWidth = widths[col.key] ?? col.width ?? DEFAULT_COL_WIDTH
    try {
      handle.setPointerCapture(e.pointerId)
    } catch {
      // Ignore synthetic events
    }

    const onMove = (moveEvent: PointerEvent) => {
      const delta = (moveEvent.clientX - startX) * (isRtl ? -1 : 1)
      setColumnWidth(col, startWidth + delta)
    }

    const onUp = (upEvent: PointerEvent) => {
      handle.removeEventListener("pointermove", onMove)
      handle.removeEventListener("pointerup", onUp)
      handle.removeEventListener("pointercancel", onUp)
      const delta = (upEvent.clientX - startX) * (isRtl ? -1 : 1)
      setColumnWidth(col, startWidth + delta, true)
    }

    handle.addEventListener("pointermove", onMove)
    handle.addEventListener("pointerup", onUp)
    handle.addEventListener("pointercancel", onUp)
  }

  const autoFitColumn = (col: DataTableColumn<T>) => {
    setColumnWidth(col, col.width ?? DEFAULT_COL_WIDTH, true)
  }

  const allSelected = rowIds.length > 0 && rowIds.every((id) => selection.isSelected(id))
  const someSelected = !allSelected && rowIds.some((id) => selection.isSelected(id))

  return (
    <div data-slot="data-table-wrapper" className={cn("scrollbar relative w-full overflow-x-auto rounded-(--radius-md) bg-surface shadow-(--shadow-surface)", className)}>
      <LiveRegion />
      <table ref={tableRef} role={selectable ? "grid" : undefined} data-slot="data-table" aria-multiselectable={selectable || undefined} className="w-full table-fixed border-collapse text-start text-sm text-foreground">
        <caption className="sr-only">{caption ?? t("table.caption")}</caption>
        <thead className="sticky top-0 z-10 bg-(--surface-well) text-[11px] font-semibold tracking-[0.06em] uppercase text-muted-foreground">
          <tr role={selectable ? "row" : undefined}>
            {selectable ? (
              <th scope="col" role="columnheader" className="w-12 px-3 py-2.5 text-center">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={allSelected ? true : someSelected ? "mixed" : false}
                  aria-label={t("table.selectAllRows")}
                  onClick={() => {
                    if (allSelected) {
                      selection.clear()
                      announce(t("selection.cleared"))
                    } else {
                      selection.selectAll()
                      announce(t("selection.allSelected", { count: rowIds.length }))
                    }
                  }}
                  className={cn(
                    "touch-target mx-auto inline-flex size-5 items-center justify-center border-0 transition-[background-color,border-radius,box-shadow] duration-200 ease-(--ease-expressive)",
                    allSelected || someSelected ? "rounded-full bg-primary text-primary-foreground shadow-(--shadow-sm)" : "rounded-[7px] bg-(--surface-well-control)"
                  )}
                >
                  {allSelected || someSelected ? <IconCheck className="size-3.5" aria-hidden="true" /> : null}
                </button>
              </th>
            ) : null}
            {columns.map((col) => {
              const colWidth = widths[col.key] ?? col.width ?? DEFAULT_COL_WIDTH
              const min = col.minWidth ?? DEFAULT_MIN_WIDTH
              const max = col.maxWidth ?? DEFAULT_MAX_WIDTH
              const ariaSort = col.sortable
                ? sortKey === col.key
                  ? sortDir === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
                : undefined

              return (
                <th
                  key={col.key}
                  scope="col"
                  role={selectable ? "columnheader" : undefined}
                  aria-sort={ariaSort}
                  data-column-key={col.key}
                  style={{ width: `${colWidth}px` }}
                  className={cn(
                    "relative select-none px-3.5 py-3 font-semibold text-muted-foreground",
                    col.align === "center" ? "text-center" : col.align === "end" ? "text-end" : "text-start"
                  )}
                >
                  <div className={cn("flex items-center gap-1.5 overflow-hidden", col.align === "end" && "justify-end", col.align === "center" && "justify-center")}>
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(col)}
                        aria-label={t("table.sortBy", { column: col.label })}
                        className="inline-flex min-w-0 items-center gap-1 truncate rounded-(--radius-xs) outline-none hover:text-primary focus-visible:shadow-(--focus-ring)"
                      >
                        <span className="truncate">{col.header}</span>
                        {sortKey === col.key && sortDir === "asc" ? (
                          <IconArrowUp className="size-3.5 shrink-0" aria-hidden="true" />
                        ) : sortKey === col.key && sortDir === "desc" ? (
                          <IconArrowDown className="size-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <IconSelector className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      <span className="truncate">{col.header}</span>
                    )}
                  </div>
                  {col.resizable !== false ? (
                    <div
                      role="separator"
                      tabIndex={0}
                      aria-orientation="vertical"
                      aria-label={t("table.resizeColumn", { column: col.label })}
                      aria-valuenow={colWidth}
                      aria-valuemin={min}
                      aria-valuemax={max}
                      data-slot="column-resize-handle"
                      data-column-key={col.key}
                      onPointerDown={(e) => startPointerResize(col, e)}
                      onDoubleClick={() => autoFitColumn(col)}
                      onKeyDown={(e) => {
                        const step = e.shiftKey ? RESIZE_LARGE_STEP_PX : RESIZE_STEP_PX
                        const growKey = isRtl ? "ArrowLeft" : "ArrowRight"
                        const shrinkKey = isRtl ? "ArrowRight" : "ArrowLeft"
                        if (e.key === growKey) {
                          e.preventDefault()
                          setColumnWidth(col, colWidth + step, true)
                        } else if (e.key === shrinkKey) {
                          e.preventDefault()
                          setColumnWidth(col, colWidth - step, true)
                        } else if (e.key === "Enter") {
                          e.preventDefault()
                          autoFitColumn(col)
                        }
                      }}
                      className="absolute inset-y-0 end-0 z-20 flex w-2.5 cursor-col-resize touch-none items-center justify-center outline-none hover:bg-[color-mix(in_srgb,var(--primary)_25%,transparent)] focus-visible:bg-primary"
                    >
                      <span className="h-4 w-px bg-border-strong" aria-hidden="true" />
                    </div>
                  ) : null}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <tr key={`skeleton-${i}`} aria-busy="true">
                {selectable ? <td className="px-3 py-3"><Skeleton className="mx-auto size-4" /></td> : null}
                {columns.map((col) => (
                  <td key={col.key} className="px-3 py-3"><Skeleton className="h-4 w-3/4" /></td>
                ))}
              </tr>
            ))
          ) : error ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} role="alert" className="px-4 py-8 text-center text-sm font-medium text-destructive">
                {error}
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} role="status" className="px-4 py-8 text-center text-sm text-muted-foreground">
                {emptyMessage ?? t("table.empty")}
              </td>
            </tr>
          ) : (
            sortedData.map((row, rowIndex) => {
              const id = getRowId(row, rowIndex)
              const selected = selection.isSelected(id)
              const isTabStop = selection.activeKey === id || (selection.activeKey === null && rowIndex === 0)

              return (
                <tr
                  key={id}
                  role={selectable ? "row" : undefined}
                  ref={(el) => {
                    rowRefs.current[id] = el
                  }}
                  data-row-id={id}
                  data-selected={selected ? "true" : undefined}
                  aria-selected={selectable ? selected : undefined}
                  tabIndex={selectable ? (isTabStop ? 0 : -1) : undefined}
                  onClick={
                    selectable
                      ? (e) => {
                          selection.handleItemPointer(id, e)
                          announce(t("table.selectedAnnouncement", { count: selection.selectedKeys.size, total: rowIds.length }))
                        }
                      : undefined
                  }
                  onKeyDown={
                    selectable
                      ? (e) => {
                          const nextId = selection.handleKeyDown(id, e, "vertical")
                          if (nextId) {
                            rowRefs.current[nextId]?.focus()
                          }
                        }
                      : undefined
                  }
                  className={cn(
                    "transition-colors outline-none focus-visible:bg-accent hover:bg-muted",
                    selected && "bg-[color-mix(in_srgb,var(--primary)_12%,transparent)]"
                  )}
                >
                  {selectable ? (
                    <td role="gridcell" className="px-3 py-2.5 text-center">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mx-auto inline-flex size-4.5 items-center justify-center border-0 transition-[background-color,border-radius] duration-200 ease-(--ease-expressive)",
                          selected ? "rounded-full bg-primary text-primary-foreground" : "rounded-[6px] bg-(--surface-well-control)"
                        )}
                      >
                        {selected ? <IconCheck className="size-3" /> : null}
                      </span>
                    </td>
                  ) : null}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      role={selectable ? "gridcell" : undefined}
                      className={cn(
                        "truncate px-3 py-2.5",
                        col.numeric && "tabular-nums",
                        col.align === "center" ? "text-center" : col.align === "end" ? "text-end" : "text-start"
                      )}
                    >
                      {col.cell ? col.cell(row, rowIndex) : String(row[col.key] ?? "")}
                    </td>
                  ))}
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}
