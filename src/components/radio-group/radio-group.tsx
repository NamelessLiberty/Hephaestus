"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

interface RadioGroupContextValue {
  value?: string;
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null,
);

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
}

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  className,
  children,
  ...props
}: RadioGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const handleChange = React.useCallback(
    (next: string) => {
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  return (
    <RadioGroupContext.Provider
      value={{ value: current, onValueChange: handleChange, name, disabled }}
    >
      <div
        role="radiogroup"
        data-slot="radio-group"
        className={cn("gap-2.5 grid", className)}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export interface RadioGroupItemProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  value: string;
}

export function RadioGroupItem({
  value,
  disabled,
  className,
  children,
  onClick,
  ...props
}: RadioGroupItemProps) {
  const ctx = React.useContext(RadioGroupContext);
  const checked = ctx?.value === value;
  const isDisabled = disabled ?? ctx?.disabled ?? false;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={isDisabled}
      data-slot="radio-group-item"
      data-state={checked ? "checked" : "unchecked"}
      onClick={(e) => {
        if (!isDisabled) ctx?.onValueChange(value);
        onClick?.(e);
      }}
      className={cn(
        "group/radio gap-2 text-xs inline-flex items-center text-start text-(--foreground) outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "size-4 flex shrink-0 items-center justify-center rounded-full border transition-colors",
          checked
            ? "border-(--color-primary-vibrant) bg-(--color-primary-vibrant)"
            : "border-(--border) bg-(--surface)",
        )}
      >
        {checked && <span className="size-1.5 bg-white rounded-full" />}
      </span>
      {children}
    </button>
  );
}
