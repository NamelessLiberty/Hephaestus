"use client";

import { useEffect, useState } from "react";
import { getDeviceInfo } from "../lib/get-device-info";
import type { DeviceType } from "../types";

/**
 * Returns the user's device form factor.
 *
 * @param userAgent - Optional user-agent string for SSR detection.
 * @returns The detected {@link DeviceType}.
 *
 * @example
 * ```tsx
 * const deviceType = useDeviceType()
 * ```
 */
export function useDeviceType(userAgent?: string): DeviceType {
  const [deviceType, setDeviceType] = useState<DeviceType>(() =>
    userAgent ? getDeviceInfo(userAgent).deviceType : "unknown",
  );

  useEffect(() => {
    const update = () => {
      setDeviceType(getDeviceInfo(userAgent).deviceType);
    };

    update();
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
    };
  }, [userAgent]);

  return deviceType;
}
