"use client";

import * as React from "react";
import { IconCircleFilled } from "../../icons";

import { cn } from "../../lib/utils";
import { useDropdown, useDropdownRadio } from "./dropdown-context";
import { dropdownItemVariants } from "./dropdown-item";

/**
 * Props accepted by {@link DropdownRadioItem}.
 */
export interface DropdownRadioItemProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Value represented by this radio option. */
  value: string;
  /** Keeps the menu open after selecting this option. Defaults to `false`. */
  keepOpen?: boolean;
}

/**
 * Radio option rendered inside {@link DropdownRadioGroup}.
 */
export function DropdownRadioItem({
  className,
  value,
  keepOpen = false,
  onClick,
  children,
  ...props
}: DropdownRadioItemProps) {
  const { setOpen } = useDropdown();
  const radio = useDropdownRadio();
  const isSelected = radio?.value === value;

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={isSelected}
      data-slot="dropdown-radio-item"
      data-state={isSelected ? "checked" : "unchecked"}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        radio?.onValueChange?.(value);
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
        {isSelected ? (
          <IconCircleFilled className="size-2 text-(--color-primary-vibrant)" />
        ) : null}
      </span>
      {children}
    </button>
  );
}
