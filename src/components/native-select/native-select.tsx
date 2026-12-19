import * as React from "react";

import { IconSelector } from "../../icons";
import { cn } from "../../lib/utils";

export interface NativeSelectProps extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "size"
> {
  size?: "sm" | "default";
}

export function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className="group/native-select relative w-fit"
      data-slot="native-select-wrapper"
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "h-8 min-w-0 px-2.5 pe-7 text-xs data-[size=sm]:h-7 w-full appearance-none rounded-(--radius-md) border border-(--border) bg-(--surface) text-(--foreground) transition-colors outline-none select-none focus-visible:border-(--color-primary-vibrant) focus-visible:shadow-(--focus-ring) disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
      <IconSelector
        className="end-2 size-3.5 pointer-events-none absolute top-1/2 -translate-y-1/2 text-(--color-grey-vibrant)"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  );
}

export type NativeSelectOptionProps =
  React.OptionHTMLAttributes<HTMLOptionElement>;

export function NativeSelectOption(props: NativeSelectOptionProps) {
  return <option data-slot="native-select-option" {...props} />;
}

export type NativeSelectOptGroupProps =
  React.OptgroupHTMLAttributes<HTMLOptGroupElement>;

export function NativeSelectOptGroup({
  className,
  ...props
}: NativeSelectOptGroupProps) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn(className)}
      {...props}
    />
  );
}
