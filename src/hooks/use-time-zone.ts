"use client";

import { useEffect, useState } from "react";
import { getSystemTimeZone } from "../lib/get-system-time-zone";
import type { UseTimeZoneOptions, UseTimeZoneReturn } from "../types";

/**
 * Returns the active IANA time zone and a setter to update it.
 *
 * @param params - Optional `defaultTimeZone` override.
 * @returns Object containing `timeZone` and `setTimeZone`.
 *
 * @example
 * ```tsx
 * const { timeZone, setTimeZone } = useTimeZone()
 * ```
 */
export function useTimeZone(
  params: UseTimeZoneOptions = {},
): UseTimeZoneReturn {
  const { defaultTimeZone } = params;
  const [timeZone, setTimeZone] = useState<string>(defaultTimeZone ?? "UTC");

  useEffect(() => {
    if (defaultTimeZone) return;
    setTimeZone(getSystemTimeZone());
  }, [defaultTimeZone]);

  return { timeZone, setTimeZone };
}
