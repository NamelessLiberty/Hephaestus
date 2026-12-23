"use client"

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { renderIconProp } from "../../lib/render-icon-prop"
import { useTabs, useTabsList } from "./tabs-context"

const TAB_ICON_SIZE = 14

const tabsTriggerVariants = cva(
  [
    "pressable touch-target relative inline-flex cursor-pointer items-center justify-center gap-1.5 font-medium whitespace-nowrap",
    "transition-all duration-150 outline-none select-none motion-reduce:transition-none",
    "text-muted-foreground hover:text-foreground",
    "focus-visible:shadow-(--focus-ring)",
    "disabled:pointer-events-none disabled:opacity-50",
    "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "rounded-t-(--radius-xs) pb-2.5 after:absolute after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:after:opacity-100 group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[orientation=horizontal]/tabs:after:h-[2.5px] group-data-[orientation=vertical]/tabs:after:inset-y-1 group-data-[orientation=vertical]/tabs:after:end-0 group-data-[orientation=vertical]/tabs:after:w-[2.5px]",
        line:
          "rounded-t-(--radius-xs) pb-2.5 after:absolute after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:after:opacity-100 group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[orientation=horizontal]/tabs:after:h-[2.5px] group-data-[orientation=vertical]/tabs:after:inset-y-1 group-data-[orientation=vertical]/tabs:after:end-0 group-data-[orientation=vertical]/tabs:after:w-[2.5px]",
        pill: "rounded-full data-[state=active]:bg-surface data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:shadow-(--shadow-sm)",
      },
      size: {
        s: "h-7 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        m: "h-8 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
        l: "h-9 px-4 text-sm [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "m",
    },
  }
)

/**
 * Props accepted by {@link TabsTrigger}.
 */
export interface TabsTriggerProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Unique tab identifier matching a {@link TabsContent} `value`. */
  value: string
  /** Optional leading icon. */
  startIcon?: React.ReactNode
  /** Optional trailing icon. */
  endIcon?: React.ReactNode
}

/**
 * Interactive tab button rendered inside {@link TabsList}.
 */
export function TabsTrigger({ className, value, startIcon, endIcon, onClick, children, ...props }: TabsTriggerProps) {
  const { value: activeValue, setValue, baseId } = useTabs()
  const { variant, size } = useTabsList()
  const isActive = activeValue === value

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isActive}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isActive ? 0 : -1}
      data-slot="tabs-trigger"
      data-state={isActive ? "active" : "inactive"}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          setValue(value)
        }
      }}
      className={cn(tabsTriggerVariants({ variant, size }), className)}
      {...props}
    >
      {startIcon ? (
        <span data-icon="inline-start" className="inline-flex shrink-0 items-center">
          {renderIconProp(startIcon, TAB_ICON_SIZE)}
        </span>
      ) : null}
      {children}
      {endIcon ? (
        <span data-icon="inline-end" className="inline-flex shrink-0 items-center">
          {renderIconProp(endIcon, TAB_ICON_SIZE)}
        </span>
      ) : null}
    </button>
  )
}
