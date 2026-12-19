"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { DropdownRadioContext } from "./dropdown-context";

/**
 * Props accepted by {@link DropdownRadioGroup}.
 */
export interface DropdownRadioGroupProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Currently selected radio value. */
  value?: string;
  /** Callback fired when a {@link DropdownRadioItem} is selected. */
  onValueChange?: (value: string) => void;
}

/**
 * Single-select radio group wrapping {@link DropdownRadioItem}s.
 */
export function DropdownRadioGroup({
  className,
  value,
  onValueChange,
  children,
  ...props
}: DropdownRadioGroupProps) {
  const contextValue = React.useMemo(
    () => ({ value, onValueChange }),
    [value, onValueChange],
  );

  return (
    <DropdownRadioContext.Provider value={contextValue}>
      <div
        role="radiogroup"
        data-slot="dropdown-radio-group"
        className={cn("py-0.5", className)}
        {...props}
      >
        {children}
      </div>
    </DropdownRadioContext.Provider>
  );
}
