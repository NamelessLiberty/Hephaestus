"use client";

import * as React from "react";

import { useKeyboardFocus } from "../../hooks/use-keyboard-focus";
import { cn } from "../../lib/utils";
import { useInputGroup } from "./input-group-context";

/**
 * Props accepted by {@link InputGroupTextarea}.
 */
export interface InputGroupTextareaProps extends React.ComponentPropsWithoutRef<"textarea"> {
  /** Marks the textarea as invalid. */
  invalid?: boolean;
}

/**
 * Borderless `<textarea>` designed to sit inside an {@link InputGroup} with block addons.
 */
export const InputGroupTextarea = React.forwardRef<
  HTMLTextAreaElement,
  InputGroupTextareaProps
>(function InputGroupTextarea(
  {
    className,
    disabled,
    invalid,
    "aria-invalid": ariaInvalid,
    onPointerDown,
    onFocus,
    onBlur,
    ...props
  },
  ref,
) {
  const group = useInputGroup();
  const { keyboardFocusProps } = useKeyboardFocus<HTMLTextAreaElement>();
  const isInvalid =
    invalid ??
    (ariaInvalid === true ||
      ariaInvalid === "true" ||
      (group?.invalid ?? false));

  return (
    <textarea
      ref={ref}
      data-slot="input-group-control"
      disabled={disabled ?? group?.disabled}
      aria-invalid={isInvalid || undefined}
      {...keyboardFocusProps}
      onPointerDown={(e) => {
        keyboardFocusProps.onPointerDown(e);
        onPointerDown?.(e);
      }}
      onFocus={(e) => {
        keyboardFocusProps.onFocus(e);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        keyboardFocusProps.onBlur(e);
        onBlur?.(e);
      }}
      className={cn(
        "min-h-20 px-3 py-2 text-sm w-full flex-1 resize-none border-0 bg-transparent text-(--foreground) shadow-none outline-none placeholder:text-(--color-grey-vibrant) disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
});
