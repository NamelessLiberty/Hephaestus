"use client";

import * as React from "react";
import { IconCheck, IconCopy } from "../../icons";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";

const DEFAULT_RESET_MS = 2000;

/**
 * Props accepted by {@link CopyButton}.
 */
export interface CopyButtonProps extends Omit<
  ButtonElementProps,
  "children" | "onCopy"
> {
  /** Text value written to the clipboard when clicked. */
  value: string;
  /** Optional callback fired after copying succeeds. */
  onCopy?: (value: string) => void;
  /** Duration in milliseconds before resetting the copied indicator. Defaults to `2000`. */
  timeout?: number;
  /** Optional label shown beside the icon when not `iconOnly`. */
  label?: React.ReactNode;
  /** Optional label shown beside the icon after copying when not `iconOnly`. */
  copiedLabel?: React.ReactNode;
}

/**
 * Generic clipboard copy button built on {@link Button} that temporarily displays
 * a check indicator after copying `value` to the clipboard.
 */
export function CopyButton({
  value,
  onCopy,
  timeout = DEFAULT_RESET_MS,
  label,
  copiedLabel,
  variant = "ghost",
  size = "s",
  iconOnly,
  onClick,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onCopy?.(value);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), timeout);
    } catch {
      // Clipboard write may be blocked in non-secure contexts
    }
  };

  const isIconOnly = iconOnly ?? !label;

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      iconOnly={isIconOnly}
      aria-label={props["aria-label"] ?? (copied ? "Copied" : "Copy")}
      onClick={handleClick}
      {...props}
    >
      {copied ? (
        <IconCheck
          className="text-(--color-positive-vibrant)"
          aria-hidden="true"
        />
      ) : (
        <IconCopy aria-hidden="true" />
      )}
      {!isIconOnly && (copied ? (copiedLabel ?? label) : label)}
    </Button>
  );
}
