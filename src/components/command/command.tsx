"use client"

import * as React from "react"

import { IconCheck, IconSearch } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Dialog } from "../dialog/dialog"
import { DialogContent } from "../dialog/dialog-content"
import { DialogDescription } from "../dialog/dialog-description"
import { DialogHeader } from "../dialog/dialog-header"
import { DialogTitle } from "../dialog/dialog-title"
import { InputGroup } from "../input-group/input-group"
import { InputGroupAddon } from "../input-group/input-group-addon"

interface CommandContextValue {
  query: string
  setQuery: (q: string) => void
  listboxId: string
  listRef: React.RefObject<HTMLDivElement | null>
  activeIndex: number
  setActiveIndex: (idx: number) => void
}

const CommandContext = React.createContext<CommandContextValue | null>(null)

export type CommandProps = React.HTMLAttributes<HTMLDivElement>

export function Command({ className, children, ...props }: CommandProps) {
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const listboxId = React.useId()
  const listRef = React.useRef<HTMLDivElement>(null)

  return (
    <CommandContext.Provider value={{ query, setQuery, listboxId, listRef, activeIndex, setActiveIndex }}>
      <div
        data-slot="command"
        className={cn("frost-heavy flex size-full flex-col overflow-hidden rounded-(--radius-md) text-foreground", className)}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  )
}

export function CommandDialog({
  title,
  description,
  children,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
}) {
  const { t } = useHephaestusI18n()
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{title ?? t("command.title")}</DialogTitle>
          <DialogDescription>{description ?? t("command.description")}</DialogDescription>
        </DialogHeader>
        <Command className="border-0 shadow-none">{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

export function CommandInput({ className, value, onChange, onKeyDown, placeholder, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  const ctx = React.useContext(CommandContext)
  const { t } = useHephaestusI18n()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e)
    const items = Array.from(ctx?.listRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not([disabled])') ?? [])
    if (items.length === 0 || !ctx) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      const next = (ctx.activeIndex + 1) % items.length
      ctx.setActiveIndex(next)
      items[next]?.scrollIntoView({ block: "nearest" })
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      const prev = (ctx.activeIndex - 1 + items.length) % items.length
      ctx.setActiveIndex(prev)
      items[prev]?.scrollIntoView({ block: "nearest" })
    } else if (e.key === "Enter" && items[ctx.activeIndex]) {
      e.preventDefault()
      items[ctx.activeIndex]?.click()
    }
  }

  return (
    <div data-slot="command-input-wrapper" className="border-b border-border-subtle p-2">
      <InputGroup className="h-9 border-0 bg-transparent shadow-none">
        <InputGroupAddon align="inline-start">
          <IconSearch className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </InputGroupAddon>
        <input
          data-slot="command-input"
          role="combobox"
          aria-expanded="true"
          aria-controls={ctx?.listboxId}
          aria-autocomplete="list"
          placeholder={placeholder ?? t("command.placeholder")}
          value={value ?? ctx?.query ?? ""}
          onKeyDown={handleKeyDown}
          onChange={(e) => {
            ctx?.setQuery(e.target.value)
            ctx?.setActiveIndex(0)
            onChange?.(e)
          }}
          className={cn("w-full bg-transparent px-2 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className)}
          {...props}
        />
      </InputGroup>
    </div>
  )
}

export function CommandList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(CommandContext)
  return (
    <div
      ref={ctx?.listRef}
      id={ctx?.listboxId}
      role="listbox"
      data-slot="command-list"
      className={cn("scrollbar scrollbar-thin scroll-edge-fade-y max-h-72 overflow-y-auto p-1", className)}
      {...props}
    />
  )
}

export function CommandEmpty({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { t } = useHephaestusI18n()
  return (
    <div role="presentation" data-slot="command-empty" className={cn("text-vibrant-muted py-6 text-center text-sm", className)} {...props}>
      {children ?? t("command.empty")}
    </div>
  )
}

export function CommandGroup({ heading, className, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { heading?: React.ReactNode }) {
  return (
    <div role="group" data-slot="command-group" className={cn("p-1", className)} {...props}>
      {heading ? <div className="text-vibrant-muted px-2.5 py-1 text-xs font-semibold">{heading}</div> : null}
      {children}
    </div>
  )
}

export function CommandSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" data-slot="command-separator" className={cn("-mx-1 my-1 h-px bg-border-subtle", className)} {...props} />
}

export function CommandItem({ className, children, selected, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={Boolean(selected)}
      data-slot="command-item"
      data-selected={selected ? "true" : undefined}
      className={cn(
        "touch-target pressable flex w-full items-center gap-2 rounded-(--radius-sm) px-2.5 py-2 text-start text-sm text-foreground outline-none transition-colors hover:bg-accent focus-visible:bg-accent disabled:pointer-events-none disabled:opacity-50 data-[selected=true]:bg-accent [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      {selected ? <IconCheck className="ms-auto size-4 text-primary" aria-hidden="true" /> : null}
    </button>
  )
}

export function CommandShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="command-shortcut" className={cn("text-vibrant-muted ms-auto text-xs tracking-widest", className)} {...props} />
}
