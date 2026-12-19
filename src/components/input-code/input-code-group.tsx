"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { useInputCode } from "./input-code-context";

/**
 * Props accepted by {@link InputCodeGroup}.
 */
export type InputCodeGroupProps = React.ComponentPropsWithoutRef<"div">;

/**
 * Groups contiguous {@link InputCodeSlot} elements into a joined segment.
 */
export function InputCodeGroup({ className, ...props }: InputCodeGroupProps) {
  const { invalid } = useInputCode();

  return (
    <div
      data-slot="input-code-group"
      aria-invalid={invalid || undefined}
      className={cn("flex items-center", className)}
      {...props}
    />
  );
}
