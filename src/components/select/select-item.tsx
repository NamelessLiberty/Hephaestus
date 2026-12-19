"use client";

import * as React from "react";
import { IconCheck } from "../../icons";

import { cn } from "../../lib/utils";
import { useSelect } from "./select-context";

/**
 * Props accepted by {@link SelectItem}.
 */
export interface SelectItemProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Option value emitted on selection. */
  value: string;
  /** Optional display text override used by {@link SelectValue}. */
  textValue?: string;
  /** Whether to render the trailing checkmark when selected. Defaults to `true`. */
  showCheck?: boolean;
}

/**
 * Selectable option inside {@link SelectContent}.
 */
export function SelectItem({
  className,
  value,
  textValue,
  showCheck = true,
  children,
  onClick,
  ...props
}: SelectItemProps) {
  const { value: selectedValue, selectValue, registerLabel } = useSelect();
  const isSelected = Array.isArray(selectedValue)
    ? selectedValue.includes(value)
    : selectedValue === value;
  const resolvedLabel = textValue ?? children;

  React.useEffect(() => {
    registerLabel(value, resolvedLabel);
  }, [value, resolvedLabel, registerLabel]);

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      data-slot="select-item"
      data-selected={isSelected ? "true" : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          selectValue(value, resolvedLabel);
        }
      }}
      className={cn(
        "gap-2 py-1.5 ps-2 text-sm relative flex w-full cursor-pointer items-center rounded-(--radius-sm) text-start text-(--foreground)",
        showCheck ? "pe-8" : "pe-2.5",
        "transition-colors duration-100 outline-none select-none",
        "hover:bg-(--accent) hover:text-(--accent-foreground) focus-visible:bg-(--accent)",
        "data-[selected=true]:font-medium data-[selected=true]:bg-(--accent)/70",
        "disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="flex-1 truncate">{children}</span>
      {showCheck ? (
        <span className="end-2 size-4 pointer-events-none absolute flex items-center justify-center">
          {isSelected ? (
            <IconCheck className="size-3.5 text-(--color-primary-vibrant)" />
          ) : null}
        </span>
      ) : null}
    </button>
  );
}
