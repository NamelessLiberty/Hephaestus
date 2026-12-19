/**
 * Resolves the runtime's IANA time zone, falling back to `"UTC"`.
 *
 * @returns An IANA time zone string (e.g. `"Europe/Prague"` or `"UTC"`).
 *
 * @example
 * ```ts
 * const tz = getSystemTimeZone()
 * ```
 */
export function getSystemTimeZone(): string {
  if (typeof Intl === "undefined") return "UTC";
  return new Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}
