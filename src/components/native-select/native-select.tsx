import * as React from "react"

import { IconSelector } from "../../icons"
import { cn } from "../../lib/utils"

export interface NativeSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  size?: "sm" | "default"
}

export function NativeSelect({ className, size = "default", ...props }: NativeSelectProps) {
  return (
    <div className="group/native-select relative w-fit" data-slot="native-select-wrapper">
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "touch-target h-9 w-full min-w-0 appearance-none rounded-(--radius-md) border border-border bg-surface px-3 pe-8 text-sm text-foreground transition-colors outline-none select-none focus-visible:border-primary focus-visible:shadow-(--focus-ring) aria-invalid:border-destructive disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-[size=sm]:h-8",
          className
        )}
        {...props}
      />
      <IconSelector className="pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" data-slot="native-select-icon" />
    </div>
  )
}

export type NativeSelectOptionProps = React.OptionHTMLAttributes<HTMLOptionElement>

export function NativeSelectOption(props: NativeSelectOptionProps) {
  return <option data-slot="native-select-option" {...props} />
}

export type NativeSelectOptGroupProps = React.OptgroupHTMLAttributes<HTMLOptGroupElement>

export function NativeSelectOptGroup({ className, ...props }: NativeSelectOptGroupProps) {
  return <optgroup data-slot="native-select-optgroup" className={cn(className)} {...props} />
}
