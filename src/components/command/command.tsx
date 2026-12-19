"use client";

import * as React from "react";

import { IconCheck, IconSearch } from "../../icons";
import { cn } from "../../lib/utils";
import { Dialog } from "../dialog/dialog";
import { DialogContent } from "../dialog/dialog-content";
import { DialogDescription } from "../dialog/dialog-description";
import { DialogHeader } from "../dialog/dialog-header";
import { DialogTitle } from "../dialog/dialog-title";
import { InputGroup } from "../input-group/input-group";
import { InputGroupAddon } from "../input-group/input-group-addon";

interface CommandContextValue {
  query: string;
  setQuery: (q: string) => void;
}

const CommandContext = React.createContext<CommandContextValue | null>(null);

export type CommandProps = React.HTMLAttributes<HTMLDivElement>;

export function Command({ className, children, ...props }: CommandProps) {
  const [query, setQuery] = React.useState("");
  return (
    <CommandContext.Provider value={{ query, setQuery }}>
      <div
        data-slot="command"
        className={cn(
          "flex size-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--border) bg-(--surface) text-(--foreground)",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  );
}

export function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent className="p-0 overflow-hidden">
        <Command className="border-0">{children}</Command>
      </DialogContent>
    </Dialog>
  );
}

export function CommandInput({
  className,
  value,
  onChange,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const ctx = React.useContext(CommandContext);
  return (
    <div
      data-slot="command-input-wrapper"
      className="p-1.5 border-b border-(--border)"
    >
      <InputGroup className="h-8 border-0 bg-transparent shadow-none">
        <input
          data-slot="command-input"
          value={value ?? ctx?.query ?? ""}
          onChange={(e) => {
            ctx?.setQuery(e.target.value);
            onChange?.(e);
          }}
          className={cn(
            "px-2 text-xs w-full bg-transparent text-(--foreground) outline-none placeholder:text-(--color-grey-vibrant) disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        />
        <InputGroupAddon>
          <IconSearch className="size-3.5 shrink-0 text-(--color-grey-vibrant)" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export function CommandList({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="command-list"
      className={cn("scrollbar max-h-72 p-1 overflow-y-auto", className)}
      {...props}
    />
  );
}

export function CommandEmpty({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="command-empty"
      className={cn(
        "py-6 text-xs text-center text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export function CommandGroup({
  heading,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { heading?: React.ReactNode }) {
  return (
    <div data-slot="command-group" className={cn("p-1", className)} {...props}>
      {heading && (
        <div className="px-2 py-1 font-medium text-[11px] text-(--color-grey-vibrant)">
          {heading}
        </div>
      )}
      {children}
    </div>
  );
}

export function CommandSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="command-separator"
      className={cn("-mx-1 my-1 h-px bg-(--border)", className)}
      {...props}
    />
  );
}

export function CommandItem({
  className,
  children,
  selected,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      type="button"
      data-slot="command-item"
      data-selected={selected ? "true" : undefined}
      className={cn(
        "gap-2 px-2 py-1.5 text-xs [&_svg:not([class*='size-'])]:size-3.5 flex w-full items-center rounded-(--radius-sm) text-start transition-colors outline-none hover:bg-(--accent) disabled:pointer-events-none disabled:opacity-50 data-[selected=true]:bg-(--accent)",
        className,
      )}
      {...props}
    >
      {children}
      {selected && (
        <IconCheck className="size-3.5 ms-auto text-(--color-primary-vibrant)" />
      )}
    </button>
  );
}

export function CommandShortcut({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "tracking-widest ms-auto text-[11px] text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}
