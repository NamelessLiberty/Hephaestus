"use client"

import * as React from "react"

export interface UseMultiSelectOptions<T extends string = string> {
  items: readonly T[]
  selectedKeys?: ReadonlySet<T>
  defaultSelectedKeys?: Iterable<T>
  onSelectionChange?: (keys: Set<T>) => void
  multiple?: boolean
  disabledKeys?: ReadonlySet<T>
}

/**
 * Accessible keyboard & pointer multi-selection engine supporting:
 * - `Space` / `Ctrl+Click` / `Cmd+Click` to toggle an item
 * - `Shift+Arrow` / `Shift+Click` for contiguous range selection
 * - `Ctrl/Cmd+A` to select all enabled items
 * - `Escape` to clear selection
 * - Roving focus tracking (`activeKey`)
 */
export function useMultiSelect<T extends string = string>({
  items,
  selectedKeys: controlledKeys,
  defaultSelectedKeys,
  onSelectionChange,
  multiple = true,
  disabledKeys,
}: UseMultiSelectOptions<T>) {
  const [internalKeys, setInternalKeys] = React.useState<Set<T>>(() => new Set(defaultSelectedKeys))
  const [activeKey, setActiveKey] = React.useState<T | null>(items[0] ?? null)
  const anchorRef = React.useRef<T | null>(null)

  const selectedKeys = controlledKeys ?? internalKeys

  const commit = React.useCallback(
    (next: Set<T>) => {
      if (!controlledKeys) setInternalKeys(next)
      onSelectionChange?.(next)
    },
    [controlledKeys, onSelectionChange]
  )

  const isDisabled = React.useCallback((key: T) => disabledKeys?.has(key) ?? false, [disabledKeys])

  const getRange = React.useCallback(
    (from: T, to: T): T[] => {
      const startIdx = items.indexOf(from)
      const endIdx = items.indexOf(to)
      if (startIdx === -1 || endIdx === -1) return [to]
      const lo = Math.min(startIdx, endIdx)
      const hi = Math.max(startIdx, endIdx)
      return items.slice(lo, hi + 1).filter((k) => !isDisabled(k))
    },
    [items, isDisabled]
  )

  const toggle = React.useCallback(
    (key: T) => {
      if (isDisabled(key)) return
      const next = new Set(multiple ? selectedKeys : [])
      if (selectedKeys.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      anchorRef.current = key
      setActiveKey(key)
      commit(next)
    },
    [commit, isDisabled, multiple, selectedKeys]
  )

  const selectOnly = React.useCallback(
    (key: T) => {
      if (isDisabled(key)) return
      anchorRef.current = key
      setActiveKey(key)
      commit(new Set([key]))
    },
    [commit, isDisabled]
  )

  const selectRange = React.useCallback(
    (to: T) => {
      if (!multiple || isDisabled(to)) return
      const anchor = anchorRef.current ?? activeKey ?? to
      const range = getRange(anchor, to)
      setActiveKey(to)
      commit(new Set(range))
    },
    [activeKey, commit, getRange, isDisabled, multiple]
  )

  const selectAll = React.useCallback(() => {
    if (!multiple) return
    commit(new Set(items.filter((k) => !isDisabled(k))))
  }, [commit, isDisabled, items, multiple])

  const clear = React.useCallback(() => {
    commit(new Set())
  }, [commit])

  const handleItemPointer = React.useCallback(
    (key: T, event: React.MouseEvent | React.PointerEvent) => {
      if (isDisabled(key)) return
      if (multiple && event.shiftKey) {
        selectRange(key)
        return
      }
      if (multiple && (event.metaKey || event.ctrlKey)) {
        toggle(key)
        return
      }
      if (multiple) {
        toggle(key)
      } else {
        selectOnly(key)
      }
    },
    [isDisabled, multiple, selectOnly, selectRange, toggle]
  )

  const handleKeyDown = React.useCallback(
    (key: T, event: React.KeyboardEvent, orientation: "vertical" | "horizontal" = "vertical") => {
      const idx = items.indexOf(key)
      if (idx === -1) return
      const nextKeyName = orientation === "vertical" ? "ArrowDown" : "ArrowRight"
      const prevKeyName = orientation === "vertical" ? "ArrowUp" : "ArrowLeft"

      if (event.key === nextKeyName || event.key === prevKeyName) {
        event.preventDefault()
        const step = event.key === nextKeyName ? 1 : -1
        let nextIdx = idx + step
        while (nextIdx >= 0 && nextIdx < items.length) {
          const candidate = items[nextIdx]
          if (candidate !== undefined && !isDisabled(candidate)) {
            setActiveKey(candidate)
            if (multiple && event.shiftKey) {
              selectRange(candidate)
            }
            return candidate
          }
          nextIdx += step
        }
        return undefined
      }

      if (event.key === "Home") {
        event.preventDefault()
        const first = items.find((k) => !isDisabled(k))
        if (first !== undefined) {
          setActiveKey(first)
          if (multiple && event.shiftKey) selectRange(first)
          return first
        }
      }

      if (event.key === "End") {
        event.preventDefault()
        const last = [...items].reverse().find((k) => !isDisabled(k))
        if (last !== undefined) {
          setActiveKey(last)
          if (multiple && event.shiftKey) selectRange(last)
          return last
        }
      }

      if (event.key === " ") {
        event.preventDefault()
        toggle(key)
        return undefined
      }

      if (multiple && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a") {
        event.preventDefault()
        selectAll()
        return undefined
      }

      if (event.key === "Escape") {
        event.preventDefault()
        clear()
        return undefined
      }

      return undefined
    },
    [clear, isDisabled, items, multiple, selectAll, selectRange, toggle]
  )

  return {
    selectedKeys,
    activeKey,
    setActiveKey,
    isSelected: (key: T) => selectedKeys.has(key),
    toggle,
    selectOnly,
    selectRange,
    selectAll,
    clear,
    handleItemPointer,
    handleKeyDown,
  }
}
