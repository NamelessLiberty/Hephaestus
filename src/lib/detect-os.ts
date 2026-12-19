import type { OperatingSystem } from "../types";

/**
 * Detects the operating system from a user-agent string, platform string, and touch capability.
 *
 * @param ua - The `navigator.userAgent` string.
 * @param platform - The `navigator.userAgentData?.platform` or `navigator.platform` string.
 * @param isTouch - Whether the device supports touch input.
 * @returns The detected {@link OperatingSystem}.
 */
export function detectOS(
  ua: string,
  platform: string,
  isTouch: boolean,
): OperatingSystem {
  if (/iPad|iPhone|iPod/i.test(ua)) return "ios";
  // iPadOS 13+ reports MacIntel in navigator.platform while supporting touch
  if (platform.toLowerCase() === "macintel" && isTouch) return "ios";
  if (/Android/i.test(ua)) return "android";
  if (/CrOS/i.test(ua)) return "chromeos";
  if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
  if (/Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua)) return "macos";
  if (/Linux/i.test(platform) || /Linux/i.test(ua)) return "linux";
  return "unknown";
}
