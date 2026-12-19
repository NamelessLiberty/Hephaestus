"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useSelect } from "./select-context";

/**
 * Props accepted by {@link SelectValue}.
 */
export interface SelectValueProps extends React.ComponentPropsWithoutRef<"span"> {
  /** Placeholder text displayed when no option is selected. */
  placeholder?: string;
}

/**
 * Displays the currently selected {@link SelectItem} label or a placeholder inside {@link SelectTrigger}.
 */
export function SelectValue({
  className,
  placeholder = "Select an option...",
  children,
  ...props
}: SelectValueProps) {
  const { value, labels } = useSelect();
  const hasValue = Array.isArray(value)
    ? value.length > 0
    : value !== undefined && value !== "";
  const resolvedLabel = !hasValue
    ? null
    : Array.isArray(value)
      ? value.map((v) => labels[v] ?? v).join(", ")
      : typeof value === "string"
        ? (labels[value] ?? value)
        : null;

  return (
    <span
      data-slot="select-value"
      data-placeholder={hasValue ? undefined : "true"}
      className={cn(
        "flex-1 truncate text-start",
        !hasValue && "text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    >
      {children ?? (hasValue ? resolvedLabel : placeholder)}
    </span>
  );
}
