"use client";

import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { useInputCode } from "./input-code-context";

const codeSlotVariants = cva(
  [
    "relative flex items-center justify-center border-y border-e border-(--border) bg-(--surface) font-mono font-medium text-(--foreground)",
    "first:rounded-s-(--radius-md) last:rounded-e-(--radius-md)",
    "transition-[border-color,box-shadow,background-color] duration-150 outline-none select-none",
    "first:border-s",
    "data-[active=true]:z-10 data-[active=true]:border-(--color-primary-vibrant) data-[keyboard-focus=true]:ring-2 data-[keyboard-focus=true]:ring-[color-mix(in_srgb,var(--color-primary-vibrant)_25%,transparent)]",
    "aria-invalid:border-(--color-negative-vibrant) data-[active=true]:aria-invalid:ring-2 data-[active=true]:aria-invalid:ring-[color-mix(in_srgb,var(--color-negative-vibrant)_25%,transparent)]",
  ].join(" "),
  {
    variants: {
      size: {
        s: "size-8 text-sm",
        m: "size-10 text-base",
        l: "size-12 text-lg",
      },
    },
    defaultVariants: {
      size: "m",
    },
  },
);

/**
 * Props accepted by {@link InputCodeSlot}.
 */
export interface InputCodeSlotProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Zero-based character index within the parent {@link InputCode}. */
  index: number;
}

/**
 * Visual character cell inside an {@link InputCodeGroup}.
 */
export function InputCodeSlot({
  index,
  className,
  ...props
}: InputCodeSlotProps) {
  const { slots, size, invalid, isKeyboardFocused } = useInputCode();
  const slot = slots[index];
  const char = slot?.char ?? null;
  const isActive = slot?.isActive ?? false;
  const hasFakeCaret = slot?.hasFakeCaret ?? false;

  return (
    <div
      data-slot="input-code-slot"
      data-active={isActive ? "true" : "false"}
      data-keyboard-focus={isActive && isKeyboardFocused ? "true" : undefined}
      aria-invalid={invalid || undefined}
      className={cn(codeSlotVariants({ size }), className)}
      {...props}
    >
      {char}
      {hasFakeCaret ? (
        <div className="inset-0 pointer-events-none absolute flex items-center justify-center">
          <div className="h-4 animate-caret-blink w-px bg-(--foreground)" />
        </div>
      ) : null}
    </div>
  );
}
