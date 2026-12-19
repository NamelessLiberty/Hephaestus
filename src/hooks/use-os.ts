"use client";

import { useEffect, useState } from "react";
import { detectOS } from "../lib/detect-os";
import { detectTouchSupport } from "../lib/detect-touch";
import type { NavigatorWithUAData, OperatingSystem } from "../types";

/**
 * Returns the user's operating system.
 *
 * @param userAgent - Optional user-agent string for SSR detection.
 * @returns The detected {@link OperatingSystem}.
 *
 * @example
 * ```tsx
 * const os = useOs()
 * ```
 */
export function useOs(userAgent?: string): OperatingSystem {
  const [os, setOs] = useState<OperatingSystem>(() =>
    userAgent ? detectOS(userAgent, "", false) : "unknown",
  );

  useEffect(() => {
    const nav = navigator as NavigatorWithUAData;
    const ua = userAgent ?? nav.userAgent ?? "";
    const platform = nav.userAgentData?.platform ?? nav.platform ?? "";
    setOs(detectOS(ua, platform, detectTouchSupport()));
  }, [userAgent]);

  return os;
}
