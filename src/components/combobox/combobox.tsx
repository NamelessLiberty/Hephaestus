"use client"

import * as React from "react"

import { IconCheck, IconChevronDown, IconX } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Button } from "../button/button"
import { InputGroup } from "../input-group/input-group"
import { InputGroupAddon } from "../input-group/input-group-addon"
import { InputGroupButton } from "../input-group/input-group-button"
import { InputGroupInput } from "../input-group/input-group-input"

interface ComboboxContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  value: string
  setValue: (value: string) => void
  query: string
  setQuery: (q: string) => void
  listboxId: string
  activeIndex: number
  setActiveIndex: (idx: number) => void
  invalid: boolean
  rootRef: React.RefObject<HTMLDivElement | null>
}

const ComboboxContext = React.createContext<ComboboxContextValue | null>(null)

export interface ComboboxProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  invalid?: boolean
  children?: React.ReactNode
}

export function Combobox({ value: valueProp, defaultValue = "", onValueChange, open: openProp, onOpenChange, invalid = false, children }: ComboboxProps) {
  const [internalVal, setInternalVal] = React.useState(defaultValue)
  const [internalOpen, setInternalOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const listboxId = React.useId()

  const value = valueProp !== undefined ? valueProp : internalVal
  const open = openProp !== undefined ? openProp : internalOpen

  const setValue = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setInternalVal(next)
      onValueChange?.(next)
    },
    [onValueChange, valueProp]
  )

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
      if (!next) setActiveIndex(-1)
    },
    [onOpenChange, openProp]
  )

  React.useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("pointerdown", onPointerDown)
    return () => window.removeEventListener("pointerdown", onPointerDown)
  }, [open, setOpen])

  return (
    <ComboboxContext.Provider value={{ open, setOpen, value, setValue, query, setQuery, listboxId, activeIndex, setActiveIndex, invalid, rootRef }}>
      <div ref={rootRef} data-slot="combobox" className="relative w-full">
        {children}
      </div>
    </ComboboxContext.Provider>
  )
}

export function ComboboxValue({ placeholder }: { placeholder?: string }) {
  const ctx = React.useContext(ComboboxContext)
  const { t } = useHephaestusI18n()
  return <span data-slot="combobox-value">{ctx?.value || placeholder || t("combobox.placeholder")}</span>
}

export function ComboboxTrigger({ className, children, onClick, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(ComboboxContext)
  const { t } = useHephaestusI18n()
  return (
    <button
      type="button"
      data-slot="combobox-trigger"
      aria-label={props["aria-label"] ?? t("combobox.toggleOptions")}
      aria-expanded={ctx?.open ?? false}
      aria-controls={ctx?.listboxId}
      onClick={(e) => {
        ctx?.setOpen(!ctx.open)
        onClick?.(e)
      }}
      className={cn("touch-target inline-flex items-center justify-center [&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    >
      {children ?? <IconChevronDown className="size-4 text-muted-foreground" />}
    </button>
  )
}

export function ComboboxInput({
  className,
  showTrigger = true,
  showClear = false,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof InputGroupInput> & {
  showTrigger?: boolean
  showClear?: boolean
}) {
  const ctx = React.useContext(ComboboxContext)
  const { t } = useHephaestusI18n()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e)
    if (!ctx) return
    const options = Array.from(ctx.rootRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not([disabled])') ?? [])
    if (e.key === "ArrowDown") {
      e.preventDefault()
      if (!ctx.open) {
        ctx.setOpen(true)
        ctx.setActiveIndex(0)
        return
      }
      ctx.setActiveIndex(options.length > 0 ? (ctx.activeIndex + 1) % options.length : -1)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (!ctx.open) {
        ctx.setOpen(true)
        ctx.setActiveIndex(options.length - 1)
        return
      }
      ctx.setActiveIndex(options.length > 0 ? (ctx.activeIndex - 1 + options.length) % options.length : -1)
    } else if (e.key === "Enter" && ctx.open && ctx.activeIndex >= 0 && options[ctx.activeIndex]) {
      e.preventDefault()
      options[ctx.activeIndex]?.click()
    } else if (e.key === "Escape" && ctx.open) {
      e.preventDefault()
      ctx.setOpen(false)
    }
  }

  return (
    <InputGroup className={cn("w-full", className)}>
      <InputGroupInput
        role="combobox"
        aria-expanded={ctx?.open ?? false}
        aria-controls={ctx?.listboxId}
        aria-autocomplete="list"
        aria-invalid={ctx?.invalid || undefined}
        value={ctx?.query ?? ""}
        placeholder={props.placeholder ?? t("combobox.placeholder")}
        onFocus={() => ctx?.setOpen(true)}
        onKeyDown={handleKeyDown}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          ctx?.setQuery(e.target.value)
          ctx?.setOpen(true)
          ctx?.setActiveIndex(0)
        }}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showClear && ctx?.value ? (
          <InputGroupButton
            size="icon-xs"
            aria-label={t("common.clear")}
            onClick={() => {
              ctx.setValue("")
              ctx.setQuery("")
            }}
          >
            <IconX className="size-3.5" aria-hidden="true" />
          </InputGroupButton>
        ) : null}
        {showTrigger ? (
          <InputGroupButton size="icon-xs" aria-label={t("combobox.toggleOptions")} onClick={() => ctx?.setOpen(!ctx.open)}>
            <IconChevronDown className="size-3.5" aria-hidden="true" />
          </InputGroupButton>
        ) : null}
      </InputGroupAddon>
    </InputGroup>
  )
}

export function ComboboxContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(ComboboxContext)
  if (!ctx?.open) return null
  return (
    <div
      data-slot="combobox-content"
      className={cn("frost materialize-enter absolute start-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-(--radius-md)", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function ComboboxList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(ComboboxContext)
  return (
    <div
      id={ctx?.listboxId}
      role="listbox"
      data-slot="combobox-list"
      className={cn("scrollbar scrollbar-thin scroll-edge-fade-y max-h-60 overflow-y-auto p-1", className)}
      {...props}
    />
  )
}

export function ComboboxItem({
  value,
  className,
  children,
  onClick,
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> & { value?: string }) {
  const ctx = React.useContext(ComboboxContext)
  const selected = value !== undefined && ctx?.value === value
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      data-slot="combobox-item"
      data-selected={selected ? "true" : undefined}
      onClick={(e) => {
        if (value !== undefined) {
          ctx?.setValue(value)
          ctx?.setQuery(value)
          ctx?.setOpen(false)
        }
        onClick?.(e)
      }}
      className={cn(
        "touch-target flex w-full items-center justify-between gap-2 rounded-(--radius-sm) px-2.5 py-2 text-start text-sm text-foreground outline-none transition-colors hover:bg-accent focus-visible:bg-accent data-[selected=true]:bg-accent",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {selected ? <IconCheck className="size-4 shrink-0 text-primary" aria-hidden="true" /> : null}
    </button>
  )
}

export function ComboboxGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="group" data-slot="combobox-group" className={cn("p-1", className)} {...props} />
}

export function ComboboxLabel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="combobox-label" className={cn("text-vibrant-muted px-2.5 py-1 text-xs font-semibold", className)} {...props} />
}

export function ComboboxCollection({ children }: { children?: React.ReactNode }) {
  return <>{children}</>
}

export function ComboboxEmpty({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { t } = useHephaestusI18n()
  return (
    <div role="status" data-slot="combobox-empty" className={cn("text-vibrant-muted py-4 text-center text-sm", className)} {...props}>
      {children ?? t("combobox.empty")}
    </div>
  )
}

export function ComboboxSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" data-slot="combobox-separator" className={cn("-mx-1 my-1 h-px bg-border-subtle", className)} {...props} />
}

export function ComboboxChips({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="combobox-chips" className={cn("flex min-h-9 flex-wrap items-center gap-1 rounded-(--radius-md) border border-border bg-surface px-2 py-1 text-sm", className)} {...props} />
}

export function ComboboxChip({ className, children, onRemove, ...props }: React.HTMLAttributes<HTMLSpanElement> & { onRemove?: () => void }) {
  const { t } = useHephaestusI18n()
  return (
    <span data-slot="combobox-chip" className={cn("inline-flex items-center gap-1 rounded-(--radius-sm) bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground", className)} {...props}>
      {children}
      {onRemove ? (
        <Button type="button" variant="ghost" size="xs" iconOnly aria-label={t("combobox.removeItem", { label: typeof children === "string" ? children : "" })} className="size-4 p-0" onClick={onRemove}>
          <IconX className="size-3" aria-hidden="true" />
        </Button>
      ) : null}
    </span>
  )
}

export function ComboboxChipList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="combobox-chip-list" className={cn("flex flex-wrap gap-1", className)} {...props} />
}

export function ComboboxChipsInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input data-slot="combobox-chips-input" className={cn("min-w-16 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground", className)} {...props} />
}
