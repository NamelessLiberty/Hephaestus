"use client"

import * as React from "react"

import { SelectContext } from "./select-context"

function collectSelectLabels(children: React.ReactNode, map: Record<string, React.ReactNode>, inContent: boolean): void {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    const type = child.type as { displayName?: string; name?: string } | string
    const typeName = typeof type === "function" || typeof type === "object" ? (type.displayName ?? type.name) : undefined
    const props = child.props as { value?: unknown; textValue?: React.ReactNode; children?: React.ReactNode }

    if (inContent && (typeName === "SelectItem" || (typeof props.value === "string" && props.children !== undefined))) {
      map[props.value as string] = props.textValue ?? props.children
      return
    }

    const entersContent = inContent || typeName === "SelectContent"
    if (props.children !== undefined) {
      collectSelectLabels(props.children, map, entersContent)
    }
  })
}

/**
 * Props accepted by {@link Select}.
 */
export interface SelectProps<TMultiple extends boolean = false> {
  /** Enables selecting multiple options simultaneously. Defaults to `false`. */
  multiple?: TMultiple
  /** Controlled selected value (`string` or `string[]` when `multiple` is true). */
  value?: TMultiple extends true ? string[] : string
  /** Initial uncontrolled selected value. */
  defaultValue?: TMultiple extends true ? string[] : string
  /** Callback fired when the selected value changes. */
  onValueChange?: (value: TMultiple extends true ? string[] : string) => void
  /** Controlled open state. */
  open?: boolean
  /** Initial uncontrolled open state. */
  defaultOpen?: boolean
  /** Callback fired when the open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the field as invalid. */
  invalid?: boolean
  /** Optional form field name; renders a hidden input when provided. */
  name?: string
  /** Trigger and content children. */
  children: React.ReactNode
}

/**
 * Root coordinator for a single-select or multi-select listbox with portal-positioned {@link SelectContent}.
 */
export function Select<TMultiple extends boolean = false>({
  multiple = false as TMultiple,
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  invalid = false,
  name,
  children,
}: SelectProps<TMultiple>) {
  const isValueControlled = valueProp !== undefined
  const [internalValue, setInternalValue] = React.useState<string | string[] | undefined>(defaultValue ?? (multiple ? [] : undefined))
  const value = isValueControlled ? valueProp : internalValue

  const isOpenControlled = openProp !== undefined
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = isOpenControlled ? openProp : internalOpen

  const [labels, setLabels] = React.useState<Record<string, React.ReactNode>>({})
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)

  const derivedLabels = React.useMemo(() => {
    const map: Record<string, React.ReactNode> = {}
    collectSelectLabels(children, map, false)
    return map
  }, [children])

  const mergedLabels = React.useMemo(() => ({ ...labels, ...derivedLabels }), [labels, derivedLabels])

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (disabled && next) return
      if (!isOpenControlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [disabled, isOpenControlled, onOpenChange]
  )

  const registerLabel = React.useCallback((itemValue: string, label: React.ReactNode) => {
    setLabels((prev) => (prev[itemValue] === label ? prev : { ...prev, [itemValue]: label }))
  }, [])

  const selectValue = React.useCallback(
    (next: string, label?: React.ReactNode) => {
      if (label !== undefined) registerLabel(next, label)
      if (multiple) {
        const currentList = Array.isArray(value) ? value : []
        const exists = currentList.includes(next)
        const updated = exists ? currentList.filter((v) => v !== next) : [...currentList, next]
        if (!isValueControlled) setInternalValue(updated)
        ;(onValueChange as ((v: string[]) => void) | undefined)?.(updated)
        return
      }
      if (!isValueControlled) setInternalValue(next)
      ;(onValueChange as ((v: string) => void) | undefined)?.(next)
      setOpen(false)
    },
    [multiple, value, isValueControlled, onValueChange, registerLabel, setOpen]
  )

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (triggerRef.current?.contains(target) || contentRef.current?.contains(target)) return
      setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("pointerdown", onPointerDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open, setOpen])

  const contextValue = React.useMemo(
    () => ({
      multiple,
      value,
      selectValue,
      registerLabel,
      labels: mergedLabels,
      open,
      setOpen,
      disabled,
      invalid,
      triggerRef,
      contentRef,
    }),
    [multiple, value, selectValue, registerLabel, mergedLabels, open, setOpen, disabled, invalid]
  )

  return (
    <SelectContext.Provider value={contextValue}>
      {children}
      {name ? <input type="hidden" name={name} value={Array.isArray(value) ? value.join(",") : (value ?? "")} /> : null}
    </SelectContext.Provider>
  )
}
