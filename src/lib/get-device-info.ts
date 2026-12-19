import type { DeviceInfo, NavigatorWithUAData } from "../types";
import { detectDeviceType } from "./detect-device-type";
import { detectOS } from "./detect-os";
import { detectTouchSupport } from "./detect-touch";

export const EMPTY_DEVICE_INFO: DeviceInfo = {
  deviceType: "unknown",
  os: "unknown",
  isTouch: false,
  isMobile: false,
  isTablet: false,
  isDesktop: false,
};

/**
 * Resolves {@link DeviceInfo} from the browser environment or an optional SSR user-agent string.
 *
 * @param userAgent - Optional user-agent string for server-side detection.
 * @returns Detected {@link DeviceInfo} snapshot.
 */
export function getDeviceInfo(userAgent?: string): DeviceInfo {
  const hasWindow =
    typeof window !== "undefined" && typeof navigator !== "undefined";

  if (!hasWindow && !userAgent) {
    return EMPTY_DEVICE_INFO;
  }

  const nav = hasWindow ? (navigator as NavigatorWithUAData) : undefined;
  const ua = userAgent ?? nav?.userAgent ?? "";
  const platform = nav?.userAgentData?.platform ?? nav?.platform ?? "";
  const isTouch = hasWindow ? detectTouchSupport() : false;
  const os = detectOS(ua, platform, isTouch);
  const deviceType = detectDeviceType(
    ua,
    os,
    isTouch,
    hasWindow ? window.innerWidth : undefined,
    nav?.userAgentData?.mobile,
  );

  return {
    deviceType,
    os,
    isTouch,
    isMobile: deviceType === "phone",
    isTablet: deviceType === "tablet",
    isDesktop: deviceType === "desktop",
  };
}
