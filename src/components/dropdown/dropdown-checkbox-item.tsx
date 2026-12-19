"use client";

import * as React from "react";
import { IconCheck } from "../../icons";

import { cn } from "../../lib/utils";
import { useDropdown } from "./dropdown-context";
import { dropdownItemVariants } from "./dropdown-item";

/**
 * Props accepted by {@link DropdownCheckboxItem}.
 */
export interface DropdownCheckboxItemProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Whether the checkbox item is checked. */
  checked?: boolean;
  /** Callback fired when the checked state toggles. */
  onCheckedChange?: (checked: boolean) => void;
  /** Keeps the menu open when toggled. Defaults to `true`. */
  keepOpen?: boolean;
}

/**
 * Checkable toggle item rendered inside {@link DropdownContent}.
 */
export function DropdownCheckboxItem({
  className,
  checked = false,
  onCheckedChange,
  keepOpen = true,
  onClick,
  children,
  ...props
}: DropdownCheckboxItemProps) {
  const { setOpen } = useDropdown();

  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      data-slot="dropdown-checkbox-item"
      data-state={checked ? "checked" : "unchecked"}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        onCheckedChange?.(!checked);
        if (!keepOpen) setOpen(false);
      }}
      className={cn(
        dropdownItemVariants({ variant: "default" }),
        "ps-7",
        className,
      )}
      {...props}
    >
      <span className="start-2 size-4 pointer-events-none absolute flex items-center justify-center">
        {checked ? (
          <IconCheck className="size-3.5 text-(--color-primary-vibrant)" />
        ) : null}
      </span>
      {children}
    </button>
  );
}
