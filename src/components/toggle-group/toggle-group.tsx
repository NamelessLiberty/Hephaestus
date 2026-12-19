"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { toggleVariants } from "../toggle/toggle";
import type { ToggleSize, ToggleVariant } from "../toggle/toggle";

interface ToggleGroupContextValue {
  values: string[];
  toggle: (value: string) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(
  null,
);

export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
}

function normalize(val: string | string[] | undefined): string[] {
  if (val === undefined) return [];
  return Array.isArray(val) ? val : [val];
}

export function ToggleGroup({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  variant = "outline",
  size = "s",
  className,
  children,
  ...props
}: ToggleGroupProps) {
  const [internal, setInternal] = React.useState<string[]>(() =>
    normalize(defaultValue),
  );
  const isControlled = value !== undefined;
  const values = isControlled ? normalize(value) : internal;

  const toggle = React.useCallback(
    (itemValue: string) => {
      const active = values.includes(itemValue);
      const next =
        type === "single"
          ? active
            ? []
            : [itemValue]
          : active
            ? values.filter((v) => v !== itemValue)
            : [...values, itemValue];

      if (!isControlled) setInternal(next);
      onValueChange?.(type === "single" ? (next[0] ?? "") : next);
    },
    [isControlled, onValueChange, type, values],
  );

  return (
    <ToggleGroupContext.Provider value={{ values, toggle, variant, size }}>
      <div
        role="group"
        data-slot="toggle-group"
        className={cn("gap-1 inline-flex items-center", className)}
        {...props}
      >
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
}

export interface ToggleGroupItemProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  value: string;
  variant?: ToggleVariant;
  size?: ToggleSize;
}

export function ToggleGroupItem({
  value,
  variant,
  size,
  className,
  children,
  onClick,
  ...props
}: ToggleGroupItemProps) {
  const ctx = React.useContext(ToggleGroupContext);
  const pressed = ctx?.values.includes(value) ?? false;

  return (
    <button
      type="button"
      data-slot="toggle-group-item"
      aria-pressed={pressed}
      data-state={pressed ? "on" : "off"}
      onClick={(e) => {
        ctx?.toggle(value);
        onClick?.(e);
      }}
      className={cn(
        toggleVariants({
          variant: variant ?? ctx?.variant ?? "outline",
          size: size ?? ctx?.size ?? "s",
        }),
        pressed && "bg-(--accent) text-(--foreground)",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
