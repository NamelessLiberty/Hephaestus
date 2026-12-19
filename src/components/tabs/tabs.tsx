"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { TabsContext } from "./tabs-context";
import type { TabsOrientation } from "./tabs-context";

/**
 * Props accepted by {@link Tabs}.
 */
export interface TabsProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Controlled active tab value. */
  value?: string;
  /** Initial uncontrolled active tab value. */
  defaultValue?: string;
  /** Callback fired when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Layout orientation. Defaults to `"horizontal"`. */
  orientation?: TabsOrientation;
}

/**
 * Root container coordinating active tab state and ARIA associations for {@link TabsList},
 * {@link TabsTrigger}, and {@link TabsContent}.
 */
export function Tabs({
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  children,
  ...props
}: TabsProps) {
  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const value = isControlled ? valueProp : internalValue;
  const baseId = React.useId();

  const setValue = React.useCallback(
    (next: string) => {
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const contextValue = React.useMemo(
    () => ({ value, setValue, orientation, baseId }),
    [value, setValue, orientation, baseId],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        data-slot="tabs"
        data-orientation={orientation}
        className={cn(
          "group/tabs gap-3 flex",
          orientation === "horizontal" ? "flex-col" : "flex-row items-start",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}
