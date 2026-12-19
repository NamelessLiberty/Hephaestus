"use client";

import { useEffect, useState } from "react";
import { EMPTY_DEVICE_INFO, getDeviceInfo } from "../lib/get-device-info";
import type { DeviceInfo } from "../types";

/**
 * Returns the user's device type, operating system, and touch support.
 *
 * @param userAgent - Optional user-agent string for SSR detection.
 * @returns The current {@link DeviceInfo} snapshot.
 *
 * @example
 * ```tsx
 * const { deviceType, os, isMobile, isTablet, isDesktop, isTouch } = useDevice()
 * ```
 */
export function useDevice(userAgent?: string): DeviceInfo {
  const [info, setInfo] = useState<DeviceInfo>(() =>
    userAgent ? getDeviceInfo(userAgent) : EMPTY_DEVICE_INFO,
  );

  useEffect(() => {
    const update = () => {
      setInfo(getDeviceInfo(userAgent));
    };

    update();
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
    };
  }, [userAgent]);

  return info;
}
