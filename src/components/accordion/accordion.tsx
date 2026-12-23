"use client"

import * as React from "react"

import { IconChevronDown } from "../../icons"
import { cn } from "../../lib/utils"

interface AccordionContextValue {
  openValues: string[]
  toggleValue: (value: string) => void
  baseId: string
  rootRef: React.RefObject<HTMLDivElement | null>
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)
const AccordionItemContext = React.createContext<{ value: string; isOpen: boolean; triggerId: string; panelId: string } | null>(null)

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple"
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string | string[]) => void
  collapsible?: boolean
}

function toArray(val: string | string[] | undefined): string[] {
  if (val === undefined) return []
  return Array.isArray(val) ? val : [val]
}

/**
 * WAI-ARIA APG compliant Accordion with `aria-controls`, `aria-labelledby`,
 * `role="region"`, and ArrowDown/ArrowUp/Home/End keyboard navigation.
 */
export function Accordion({ type = "single", value, defaultValue, onValueChange, collapsible = true, className, children, onKeyDown, ...props }: AccordionProps) {
  const [internal, setInternal] = React.useState<string[]>(() => toArray(defaultValue))
  const isControlled = value !== undefined
  const openValues = isControlled ? toArray(value) : internal
  const baseId = React.useId()
  const rootRef = React.useRef<HTMLDivElement>(null)

  const toggleValue = React.useCallback(
    (itemValue: string) => {
      const exists = openValues.includes(itemValue)
      let next: string[]
      if (type === "single") {
        next = exists ? (collapsible ? [] : openValues) : [itemValue]
      } else {
        next = exists ? openValues.filter((v) => v !== itemValue) : [...openValues, itemValue]
      }
      if (!isControlled) setInternal(next)
      onValueChange?.(type === "single" ? (next[0] ?? "") : next)
    },
    [collapsible, isControlled, onValueChange, openValues, type]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    const triggers = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="accordion-trigger"]:not([disabled])') ?? [])
    if (triggers.length === 0) return
    const idx = triggers.indexOf(document.activeElement as HTMLButtonElement)
    if (idx === -1) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      triggers[(idx + 1) % triggers.length]?.focus()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      triggers[(idx - 1 + triggers.length) % triggers.length]?.focus()
    } else if (e.key === "Home") {
      e.preventDefault()
      triggers[0]?.focus()
    } else if (e.key === "End") {
      e.preventDefault()
      triggers[triggers.length - 1]?.focus()
    }
  }

  return (
    <AccordionContext.Provider value={{ openValues, toggleValue, baseId, rootRef }}>
      <div ref={rootRef} data-slot="accordion" onKeyDown={handleKeyDown} className={cn("flex w-full flex-col divide-y divide-border-subtle", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

export function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext)
  const isOpen = ctx?.openValues.includes(value) ?? false
  const triggerId = `${ctx?.baseId ?? "acc"}-trigger-${value}`
  const panelId = `${ctx?.baseId ?? "acc"}-panel-${value}`
  return (
    <AccordionItemContext.Provider value={{ value, isOpen, triggerId, panelId }}>
      <div data-slot="accordion-item" data-state={isOpen ? "open" : "closed"} className={cn("py-1", className)} {...props}>
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}

export type AccordionTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>

export function AccordionTrigger({ className, children, onClick, ...props }: AccordionTriggerProps) {
  const ctx = React.useContext(AccordionContext)
  const item = React.useContext(AccordionItemContext)

  return (
    <h3 className="m-0 flex">
      <button
        type="button"
        id={item?.triggerId}
        data-slot="accordion-trigger"
        aria-expanded={item?.isOpen ?? false}
        aria-controls={item?.panelId}
        onClick={(e) => {
          if (item) ctx?.toggleValue(item.value)
          onClick?.(e)
        }}
        className={cn(
          "touch-target group/acc-trigger flex w-full items-center justify-between gap-3 rounded-(--radius-sm) py-3.5 text-start text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:shadow-(--focus-ring) focus-visible:outline-none",
          className
        )}
        {...props}
      >
        <span className="flex-1">{children}</span>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full bg-(--surface-well) text-muted-foreground transition-all duration-200 group-hover/acc-trigger:bg-(--surface-well-hover) group-hover/acc-trigger:text-foreground",
            item?.isOpen && "rotate-180 bg-[color-mix(in_srgb,var(--primary)_16%,transparent)] text-primary"
          )}
        >
          <IconChevronDown className="size-3.5" />
        </span>
      </button>
    </h3>
  )
}

export type AccordionContentProps = React.HTMLAttributes<HTMLDivElement>

export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const item = React.useContext(AccordionItemContext)
  if (!item?.isOpen) return null
  return (
    <div id={item.panelId} role="region" aria-labelledby={item.triggerId} data-slot="accordion-content" className={cn("pb-3 text-sm leading-relaxed text-muted-foreground", className)} {...props}>
      {children}
    </div>
  )
}
