"use client";

import * as React from "react";

import { IconChevronDown } from "../../icons";
import { cn } from "../../lib/utils";

interface AccordionContextValue {
  openValues: string[];
  toggleValue: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(
  null,
);
const AccordionItemContext = React.createContext<{
  value: string;
  isOpen: boolean;
} | null>(null);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  collapsible?: boolean;
}

function toArray(val: string | string[] | undefined): string[] {
  if (val === undefined) return [];
  return Array.isArray(val) ? val : [val];
}

export function Accordion({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  collapsible = true,
  className,
  children,
  ...props
}: AccordionProps) {
  const [internal, setInternal] = React.useState<string[]>(() =>
    toArray(defaultValue),
  );
  const isControlled = value !== undefined;
  const openValues = isControlled ? toArray(value) : internal;

  const toggleValue = React.useCallback(
    (itemValue: string) => {
      const exists = openValues.includes(itemValue);
      let next: string[];
      if (type === "single") {
        if (exists) {
          next = collapsible ? [] : openValues;
        } else {
          next = [itemValue];
        }
      } else {
        next = exists
          ? openValues.filter((v) => v !== itemValue)
          : [...openValues, itemValue];
      }
      if (!isControlled) setInternal(next);
      onValueChange?.(type === "single" ? (next[0] ?? "") : next);
    },
    [collapsible, isControlled, onValueChange, openValues, type],
  );

  return (
    <AccordionContext.Provider value={{ openValues, toggleValue }}>
      <div
        data-slot="accordion"
        className={cn(
          "flex w-full flex-col divide-y divide-(--border)",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function AccordionItem({
  value,
  className,
  children,
  ...props
}: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const isOpen = ctx?.openValues.includes(value) ?? false;
  return (
    <AccordionItemContext.Provider value={{ value, isOpen }}>
      <div
        data-slot="accordion-item"
        data-state={isOpen ? "open" : "closed"}
        className={cn("py-1", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export type AccordionTriggerProps =
  React.ButtonHTMLAttributes<HTMLButtonElement>;

export function AccordionTrigger({
  className,
  children,
  onClick,
  ...props
}: AccordionTriggerProps) {
  const ctx = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);

  return (
    <button
      type="button"
      data-slot="accordion-trigger"
      aria-expanded={item?.isOpen ?? false}
      onClick={(e) => {
        if (item) ctx?.toggleValue(item.value);
        onClick?.(e);
      }}
      className={cn(
        "gap-3 py-2.5 text-sm font-medium flex w-full items-center justify-between text-start text-(--foreground) transition-colors hover:text-(--color-primary-vibrant) focus-visible:shadow-(--focus-ring) focus-visible:outline-none",
        className,
      )}
      {...props}
    >
      <span className="flex-1">{children}</span>
      <IconChevronDown
        className={cn(
          "size-4 shrink-0 text-(--color-grey-vibrant) transition-transform duration-150",
          item?.isOpen && "rotate-180",
        )}
      />
    </button>
  );
}

export type AccordionContentProps = React.HTMLAttributes<HTMLDivElement>;

export function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  const item = React.useContext(AccordionItemContext);
  if (!item?.isOpen) return null;
  return (
    <div
      data-slot="accordion-content"
      className={cn(
        "pb-3 text-xs leading-relaxed text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
