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
          "touch-target h-9 min-w-0 px-3.5 pe-8 text-sm data-[size=sm]:h-8 w-full appearance-none rounded-(--radius-md) border border-transparent bg-(--surface-well) text-foreground transition-[background-color,border-color,box-shadow] outline-none select-none hover:bg-(--surface-well-hover) focus-visible:border-primary/70 focus-visible:bg-surface focus-visible:shadow-(--focus-ring) disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
          className
        )}
        {...props}
      />
      <IconSelector className="end-2.5 size-4 pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" data-slot="native-select-icon" />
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
