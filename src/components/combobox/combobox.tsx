"use client";

import * as React from "react";

import { IconCheck, IconChevronDown, IconX } from "../../icons";
import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import { InputGroup } from "../input-group/input-group";
import { InputGroupAddon } from "../input-group/input-group-addon";
import { InputGroupButton } from "../input-group/input-group-button";
import { InputGroupInput } from "../input-group/input-group-input";

interface ComboboxContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  value: string;
  setValue: (value: string) => void;
  query: string;
  setQuery: (q: string) => void;
}

const ComboboxContext = React.createContext<ComboboxContextValue | null>(null);

export interface ComboboxProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function Combobox({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  open: openProp,
  onOpenChange,
  children,
}: ComboboxProps) {
  const [internalVal, setInternalVal] = React.useState(defaultValue);
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const value = valueProp !== undefined ? valueProp : internalVal;
  const open = openProp !== undefined ? openProp : internalOpen;

  const setValue = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setInternalVal(next);
      onValueChange?.(next);
    },
    [onValueChange, valueProp],
  );

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange, openProp],
  );

  return (
    <ComboboxContext.Provider
      value={{ open, setOpen, value, setValue, query, setQuery }}
    >
      <div data-slot="combobox" className="relative w-full">
        {children}
      </div>
    </ComboboxContext.Provider>
  );
}

export function ComboboxValue({ placeholder }: { placeholder?: string }) {
  const ctx = React.useContext(ComboboxContext);
  return (
    <span data-slot="combobox-value">{ctx?.value || placeholder || ""}</span>
  );
}

export function ComboboxTrigger({
  className,
  children,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(ComboboxContext);
  return (
    <button
      type="button"
      data-slot="combobox-trigger"
      onClick={(e) => {
        ctx?.setOpen(!ctx.open);
        onClick?.(e);
      }}
      className={cn(
        "[&_svg:not([class*='size-'])]:size-4 inline-flex items-center justify-center",
        className,
      )}
      {...props}
    >
      {children ?? (
        <IconChevronDown className="size-4 text-(--color-grey-vibrant)" />
      )}
    </button>
  );
}

export function ComboboxInput({
  className,
  showTrigger = true,
  showClear = false,
  ...props
}: React.ComponentProps<typeof InputGroupInput> & {
  showTrigger?: boolean;
  showClear?: boolean;
}) {
  const ctx = React.useContext(ComboboxContext);
  return (
    <InputGroup className={cn("w-full", className)}>
      <InputGroupInput
        value={ctx?.query ?? ""}
        onFocus={() => ctx?.setOpen(true)}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          ctx?.setQuery(e.target.value);
          ctx?.setOpen(true);
        }}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showClear && ctx?.value && (
          <InputGroupButton
            size="icon-xs"
            onClick={() => {
              ctx.setValue("");
              ctx.setQuery("");
            }}
          >
            <IconX className="size-3.5" />
          </InputGroupButton>
        )}
        {showTrigger && (
          <InputGroupButton
            size="icon-xs"
            onClick={() => ctx?.setOpen(!ctx.open)}
          >
            <IconChevronDown className="size-3.5" />
          </InputGroupButton>
        )}
      </InputGroupAddon>
    </InputGroup>
  );
}

export function ComboboxContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(ComboboxContext);
  if (!ctx?.open) return null;
  return (
    <div
      data-slot="combobox-content"
      className={cn(
        "start-0 mt-1 absolute top-full z-50 w-full overflow-hidden rounded-(--radius-md) border border-(--border) bg-(--surface) text-(--foreground) shadow-(--shadow-lg)",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function ComboboxList({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-list"
      className={cn("scrollbar max-h-60 p-1 overflow-y-auto", className)}
      {...props}
    />
  );
}

export function ComboboxItem({
  value,
  className,
  children,
  onClick,
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> & {
  value?: string;
}) {
  const ctx = React.useContext(ComboboxContext);
  const selected = value !== undefined && ctx?.value === value;
  return (
    <button
      type="button"
      data-slot="combobox-item"
      data-selected={selected ? "true" : undefined}
      onClick={(e) => {
        if (value !== undefined) {
          ctx?.setValue(value);
          ctx?.setQuery(value);
          ctx?.setOpen(false);
        }
        onClick?.(e);
      }}
      className={cn(
        "gap-2 px-2 py-1.5 text-xs flex w-full items-center justify-between rounded-(--radius-sm) text-start outline-none hover:bg-(--accent)",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {selected && (
        <IconCheck className="size-3.5 shrink-0 text-(--color-primary-vibrant)" />
      )}
    </button>
  );
}

export function ComboboxGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-group"
      className={cn("p-1", className)}
      {...props}
    />
  );
}

export function ComboboxLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-label"
      className={cn(
        "px-2 py-1 font-medium text-[11px] text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxCollection({
  children,
}: {
  children?: React.ReactNode;
}) {
  return <>{children}</>;
}

export function ComboboxEmpty({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-empty"
      className={cn(
        "py-3 text-xs text-center text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-(--border)", className)}
      {...props}
    />
  );
}

export function ComboboxChips({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-chips"
      className={cn(
        "min-h-8 gap-1 px-2 py-1 text-xs flex flex-wrap items-center rounded-(--radius-md) border border-(--border) bg-(--surface)",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxChip({
  className,
  children,
  onRemove,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { onRemove?: () => void }) {
  return (
    <span
      data-slot="combobox-chip"
      className={cn(
        "gap-1 px-1.5 py-0.5 font-medium inline-flex items-center rounded-(--radius-sm) bg-(--accent) text-[11px]",
        className,
      )}
      {...props}
    >
      {children}
      {onRemove && (
        <Button
          type="button"
          variant="ghost"
          size="xs"
          className="size-4 p-0"
          onClick={onRemove}
        >
          <IconX className="size-3" />
        </Button>
      )}
    </span>
  );
}

export function ComboboxChipList({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="combobox-chip-list"
      className={cn("gap-1 flex flex-wrap", className)}
      {...props}
    />
  );
}

export function ComboboxChipsInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      data-slot="combobox-chips-input"
      className={cn(
        "min-w-16 text-xs flex-1 bg-transparent outline-none",
        className,
      )}
      {...props}
    />
  );
}
