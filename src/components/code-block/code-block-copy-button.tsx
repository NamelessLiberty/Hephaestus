"use client";

import * as React from "react";
import { IconCheck, IconCopy } from "../../icons";

import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";

const DEFAULT_COPIED_DURATION_MS = 2000;

/**
 * Props accepted by {@link CodeBlockCopyButton}.
 */
export type CodeBlockCopyButtonProps = Omit<
  ButtonElementProps,
  "href" | "onClick"
> & {
  /** Raw source text copied to the clipboard when clicked. */
  value: string;
  /** Duration in milliseconds to display the copied state. Defaults to `2000`. */
  copiedDuration?: number;
  /** Optional click callback invoked before writing to the clipboard. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

/**
 * Clipboard copy button for {@link CodeBlock} with transient check confirmation and live-region announcement.
 */
export function CodeBlockCopyButton({
  value,
  copiedDuration = DEFAULT_COPIED_DURATION_MS,
  variant = "ghost",
  size = "xs",
  iconOnly = true,
  className,
  onClick,
  ...props
}: CodeBlockCopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), copiedDuration);
    return () => window.clearTimeout(timer);
  }, [copied, copiedDuration]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) {
      return;
    }
    navigator.clipboard
      .writeText(value)
      .then(() => setCopied(true))
      .catch(() => undefined);
  };

  return (
    <>
      <Button
        data-slot="code-block-copy-button"
        data-copied={copied ? "true" : undefined}
        variant={variant}
        size={size}
        iconOnly={iconOnly}
        aria-label={copied ? "Copied" : "Copy code"}
        className={cn(
          "text-(--color-grey-vibrant) hover:text-(--foreground)",
          copied &&
            "text-(--color-positive-vibrant) hover:text-(--color-positive-vibrant)",
          className,
        )}
        onClick={handleClick}
        {...props}
      >
        {copied ? (
          <IconCheck aria-hidden="true" />
        ) : (
          <IconCopy aria-hidden="true" />
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </>
  );
}
