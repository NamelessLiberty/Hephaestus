"use client";

import * as React from "react";

import { useKeyboardFocus } from "../../hooks/use-keyboard-focus";
import { cn } from "../../lib/utils";
import { InputCodeContext } from "./input-code-context";
import type { InputCodeSize, InputCodeSlotState } from "./input-code-context";

const DEFAULT_MAX_LENGTH = 6;

/**
 * Props accepted by {@link InputCode}.
 */
export interface InputCodeProps extends Omit<
  React.ComponentPropsWithoutRef<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "pattern"
> {
  /** Total number of character slots (supports 4, 6, 8, 12, or any length). Defaults to `6`. */
  maxLength?: number;
  /** Controlled code string value. */
  value?: string;
  /** Initial uncontrolled code string value. */
  defaultValue?: string;
  /** Callback fired whenever the code value changes. */
  onChange?: (value: string) => void;
  /** Callback fired when `value.length` reaches `maxLength`. */
  onComplete?: (value: string) => void;
  /** Optional character filter regex (tested per character). */
  pattern?: RegExp | string;
  /** Automatically converts entered characters to uppercase. */
  uppercase?: boolean;
  /** Size token propagated to child {@link InputCodeSlot}s. Defaults to `"m"`. */
  size?: InputCodeSize;
  /** Marks the code input as invalid. */
  invalid?: boolean;
  /** Additional classes applied to the outer wrapper container. */
  containerClassName?: string;
  /** Slot groups and separators rendered inside the code field. */
  children: React.ReactNode;
}

function filterByPattern(
  raw: string,
  pattern: RegExp | string | undefined,
): string {
  if (!pattern) {
    return raw;
  }
  const regex = typeof pattern === "string" ? new RegExp(pattern) : pattern;
  return Array.from(raw)
    .filter((ch) => {
      regex.lastIndex = 0;
      return regex.test(ch);
    })
    .join("");
}

function buildCodeSlots(
  maxLength: number,
  currentValue: string,
  isFocused: boolean,
  caretIndex: number,
): InputCodeSlotState[] {
  const activeTarget = Math.min(
    currentValue.length,
    Math.max(0, maxLength - 1),
  );
  return Array.from({ length: maxLength }, (_, index) => {
    const char = currentValue[index] ?? null;
    const isActive = isFocused && index === Math.min(caretIndex, activeTarget);
    return { char, isActive, hasFakeCaret: isActive && char === null };
  });
}

function useInputCodeState(
  maxLength: number,
  value: string | undefined,
  defaultValue: string,
  pattern: RegExp | string | undefined,
  uppercase: boolean,
  onChange?: (value: string) => void,
  onComplete?: (value: string) => void,
) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const currentValue = (isControlled ? value : internalValue).slice(
    0,
    maxLength,
  );
  const [isFocused, setIsFocused] = React.useState(false);
  const [caretIndex, setCaretIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const syncCaret = React.useCallback(() => {
    const el = inputRef.current;
    if (el) {
      const pos = el.selectionStart ?? currentValue.length;
      setCaretIndex(Math.min(pos, Math.max(0, maxLength - 1)));
    }
  }, [currentValue.length, maxLength]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = uppercase ? e.target.value.toUpperCase() : e.target.value;
    const filtered = filterByPattern(raw, pattern).slice(0, maxLength);
    if (!isControlled) setInternalValue(filtered);
    onChange?.(filtered);
    if (filtered.length === maxLength && filtered !== currentValue)
      onComplete?.(filtered);
    setCaretIndex(Math.min(filtered.length, Math.max(0, maxLength - 1)));
  };

  return {
    currentValue,
    isFocused,
    setIsFocused,
    caretIndex,
    inputRef,
    syncCaret,
    handleChange,
  };
}

/**
 * Pure React segmented code input supporting arbitrary lengths (6, 8, 12+ digits or letters)
 * using a native accessible `<input>` overlay for seamless paste, autofill, and keyboard navigation.
 */
export function InputCode({
  maxLength = DEFAULT_MAX_LENGTH,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  pattern,
  uppercase = false,
  size = "m",
  invalid = false,
  disabled = false,
  inputMode = "text",
  containerClassName,
  className,
  children,
  onPointerDown,
  onFocus,
  onBlur,
  ...props
}: InputCodeProps) {
  const {
    currentValue,
    isFocused,
    setIsFocused,
    caretIndex,
    inputRef,
    syncCaret,
    handleChange,
  } = useInputCodeState(
    maxLength,
    value,
    defaultValue,
    pattern,
    uppercase,
    onChange,
    onComplete,
  );
  const { keyboardFocus, keyboardFocusProps } =
    useKeyboardFocus<HTMLInputElement>();

  const slots = React.useMemo(
    () => buildCodeSlots(maxLength, currentValue, isFocused, caretIndex),
    [maxLength, currentValue, isFocused, caretIndex],
  );

  const contextValue = React.useMemo(
    () => ({
      slots,
      size,
      invalid,
      disabled,
      isKeyboardFocused: keyboardFocus,
    }),
    [slots, size, invalid, disabled, keyboardFocus],
  );

  return (
    <InputCodeContext.Provider value={contextValue}>
      <div
        data-slot="input-code"
        data-disabled={disabled ? "true" : undefined}
        className={cn(
          "gap-2 relative inline-flex flex-wrap items-center select-none",
          disabled && "pointer-events-none opacity-50",
          containerClassName,
        )}
      >
        {children}
        <input
          ref={inputRef}
          type="text"
          inputMode={inputMode}
          autoComplete="one-time-code"
          spellCheck={false}
          maxLength={maxLength}
          value={currentValue}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={handleChange}
          onSelect={syncCaret}
          onKeyUp={syncCaret}
          onClick={syncCaret}
          onPointerDown={(e) => {
            keyboardFocusProps.onPointerDown(e);
            onPointerDown?.(e);
          }}
          onFocus={(e) => {
            keyboardFocusProps.onFocus(e);
            setIsFocused(true);
            syncCaret();
            onFocus?.(e);
          }}
          onBlur={(e) => {
            keyboardFocusProps.onBlur(e);
            setIsFocused(false);
            onBlur?.(e);
          }}
          className={cn(
            "inset-0 absolute h-full w-full cursor-text opacity-0 disabled:cursor-not-allowed",
            className,
          )}
          {...props}
        />
      </div>
    </InputCodeContext.Provider>
  );
}
