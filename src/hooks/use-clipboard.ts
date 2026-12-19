"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Clipboard } from "../lib/clipboard";
import type {
  ClipboardDataType,
  ClipboardEventLike,
  ClipboardWriteInput,
  UseClipboardOptions,
  UseClipboardReturn,
} from "../types";

const DEFAULT_COPIED_DURATION = 2000;

/**
 * Provides clipboard copy/read helpers with `copied` status and error state.
 *
 * @param params - Optional `copiedDuration` in milliseconds (default `2000`).
 * @returns Clipboard `copied` flag, `error`, `copy`, `read`, and `reset` helpers.
 *
 * @example
 * ```tsx
 * const { copied, copy, read } = useClipboard()
 * ```
 */
export function useClipboard(
  params: UseClipboardOptions = {},
): UseClipboardReturn {
  const { copiedDuration = DEFAULT_COPIED_DURATION } = params;
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setCopied(false);
    setError(null);
  }, [clearTimer]);

  const copy = useCallback(
    async (
      textOrValueMap: ClipboardWriteInput,
      event?: ClipboardEventLike,
    ): Promise<boolean> => {
      clearTimer();
      setError(null);

      const success = await Clipboard.write(textOrValueMap, event);
      if (success) {
        setCopied(true);
        timerRef.current = setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, copiedDuration);
      } else {
        setCopied(false);
        setError(new Error("Failed to write to clipboard"));
      }

      return success;
    },
    [clearTimer, copiedDuration],
  );

  const read = useCallback(
    <T = unknown>(
      event: ClipboardEventLike,
      type: ClipboardDataType = "text",
    ): T | undefined => Clipboard.read<T>(event, type),
    [],
  );

  useEffect(() => clearTimer, [clearTimer]);

  return { copied, error, copy, read, reset };
}
