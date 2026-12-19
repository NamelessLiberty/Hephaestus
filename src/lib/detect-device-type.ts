import type { DeviceType, OperatingSystem } from "../types";

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

/**
 * Detects the device form factor from user-agent hints, OS, touch support, and viewport width.
 *
 * @param ua - The `navigator.userAgent` string.
 * @param os - The detected {@link OperatingSystem}.
 * @param isTouch - Whether the device supports touch input.
 * @param width - Optional viewport width (`window.innerWidth`).
 * @param uaDataMobile - Optional `navigator.userAgentData?.mobile` hint.
 * @returns The detected {@link DeviceType}.
 */
export function detectDeviceType(
  ua: string,
  os: OperatingSystem,
  isTouch: boolean,
  width: number | undefined,
  uaDataMobile?: boolean,
): DeviceType {
  if (
    uaDataMobile === true ||
    /iPhone|iPod/i.test(ua) ||
    (/Android/i.test(ua) && /Mobile/i.test(ua))
  ) {
    return "phone";
  }

  if (
    /iPad/i.test(ua) ||
    (/Android/i.test(ua) && !/Mobile/i.test(ua)) ||
    (os === "ios" && isTouch)
  ) {
    return "tablet";
  }

  if (width !== undefined) {
    if (width < MOBILE_BREAKPOINT) return "phone";
    if (width < TABLET_BREAKPOINT && isTouch) return "tablet";
  }

  return ua ? "desktop" : "unknown";
}
