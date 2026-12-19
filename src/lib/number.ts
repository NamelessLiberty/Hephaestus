import type { FormatNumberOptions, NumberFormatMode } from "../types";

export type { FormatNumberOptions, NumberFormatMode } from "../types";

const DEFAULT_LENGTH = 2;
const DEFAULT_DECIMALS = 1;
const DECIMAL_BASE = 10;

const METRIC_UNITS = [
  { value: 1e12, symbol: "T" },
  { value: 1e9, symbol: "B" },
  { value: 1e6, symbol: "M" },
  { value: 1e3, symbol: "K" },
];

/**
 * Utility class for number formatting, badge capping, and compact metric abbreviations.
 */
export class Number {
  /**
   * Formats a number with length-capping (e.g. `150` -> `"99+"`) or compact metric abbreviation (e.g. `1500` -> `"1.5K"`).
   *
   * @param value - Input integer or floating point number.
   * @param lengthOrOptions - Max digit length or formatting options object (default `2`).
   * @param mode - Format mode (`"cap"` | `"compact"` | `"raw"`) when passing positional arguments (default `"cap"`).
   * @returns Formatted number string.
   *
   * @example
   * ```ts
   * Number.format(150, 2)               // "99+"
   * Number.format(42, 2)                // "42"
   * Number.format(1500, 2, "compact")   // "1.5K"
   * Number.format(2500000, 2, "compact") // "2.5M"
   * Number.format(1200, 3)              // "999+"
   * ```
   */
  static format(
    value: number,
    lengthOrOptions: number | FormatNumberOptions = DEFAULT_LENGTH,
    mode: NumberFormatMode = "cap",
  ): string {
    if (
      value === null ||
      value === undefined ||
      globalThis.Number.isNaN(value)
    ) {
      return "0";
    }

    let targetLength = DEFAULT_LENGTH;
    let targetMode = mode;
    let decimals = DEFAULT_DECIMALS;

    if (typeof lengthOrOptions === "number") {
      targetLength = lengthOrOptions;
      targetMode = mode;
    } else if (typeof lengthOrOptions === "object") {
      targetLength = lengthOrOptions.length ?? DEFAULT_LENGTH;
      targetMode = lengthOrOptions.mode ?? "cap";
      decimals = lengthOrOptions.decimals ?? DEFAULT_DECIMALS;
    }

    if (targetMode === "compact") {
      const isNegative = value < 0;
      const absValue = Math.abs(value);

      for (const unit of METRIC_UNITS) {
        if (absValue >= unit.value) {
          const formatted = (absValue / unit.value).toFixed(decimals);
          const clean = formatted.replace(/\.0+$|(\.[0-9]*[1-9])0+$/, "$1");
          return `${isNegative ? "-" : ""}${clean}${unit.symbol}`;
        }
      }

      return value % 1 === 0
        ? value.toString()
        : value.toFixed(decimals).replace(/\.0+$/, "");
    }

    if (targetMode === "cap") {
      if (targetLength <= 0) return value.toString();

      const maxCap = Math.pow(DECIMAL_BASE, targetLength) - 1;

      if (value > maxCap) {
        return `${maxCap}+`;
      }

      if (value < -maxCap) {
        return `-${maxCap}+`;
      }

      return value % 1 === 0
        ? value.toString()
        : globalThis.Number(value.toFixed(decimals)).toString();
    }

    return value.toString();
  }

  /**
   * Formats a number for badge display by capping values above `10^length - 1` (e.g. `150` -> `"99+"`).
   *
   * @param value - Input number.
   * @param length - Maximum digit length before capping (default `2`).
   * @returns Capped badge string.
   *
   * @example
   * ```ts
   * Number.formatBadge(150) // "99+"
   * ```
   */
  static formatBadge(value: number, length = DEFAULT_LENGTH): string {
    return Number.format(value, length, "cap");
  }

  /**
   * Formats a number using compact metric suffixes (`"K"`, `"M"`, `"B"`, `"T"`).
   *
   * @param value - Input number.
   * @param decimals - Maximum decimal places (default `1`).
   * @returns Compact metric string.
   *
   * @example
   * ```ts
   * Number.formatCompact(1500) // "1.5K"
   * ```
   */
  static formatCompact(value: number, decimals = DEFAULT_DECIMALS): string {
    return Number.format(value, { mode: "compact", decimals });
  }
}
