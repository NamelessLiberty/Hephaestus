import type { RgbaColor } from "../types";

const HEX_RADIX = 16;
const MAX_BYTE = 255;
const HEX_PAD_LENGTH = 2;
const SHORT_HEX_LENGTH = 3;
const SHORT_HEXA_LENGTH = 4;
const LONG_HEX_LENGTH = 6;
const LONG_HEXA_LENGTH = 8;
const ALPHA_PRECISION = 100;
const LUMINANCE_RED_WEIGHT = 0.299;
const LUMINANCE_GREEN_WEIGHT = 0.587;
const LUMINANCE_BLUE_WEIGHT = 0.114;
const LUMINANCE_THRESHOLD = 0.5;

const HEX_PATTERN = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGB_PATTERN = /^rgba?\(\s*([^)]+)\s*\)$/i;

const RGB_CHANNEL_INDEX = 0;
const GREEN_CHANNEL_INDEX = 1;
const BLUE_CHANNEL_INDEX = 2;
const ALPHA_CHANNEL_INDEX = 3;
const HEX_PAIR_STEP = 2;

/**
 * Utility class for CSS color conversion and perceived luminance checks.
 */
export class Color {
  /**
   * Converts a hex, `rgb(...)`, or `rgba(...)` CSS color string into an RGB/RGBA tuple.
   *
   * @param cssColor - CSS color string in hex, `rgb`, or `rgba` format.
   * @returns Tuple of `[r, g, b]` or `[r, g, b, a]` when alpha is present.
   *
   * @example
   * ```ts
   * Color.toRgba("#2196f3") // [33, 150, 243]
   * Color.toRgba("rgb(33, 150, 243, 0.5)") // [33, 150, 243, 0.5]
   * ```
   */
  static toRgba(cssColor: string): RgbaColor {
    const trimmed = cssColor.trim();
    const hexMatch = HEX_PATTERN.exec(trimmed);

    if (hexMatch?.[1]) {
      const raw = hexMatch[1];
      const expanded =
        raw.length === SHORT_HEX_LENGTH || raw.length === SHORT_HEXA_LENGTH
          ? raw
              .split("")
              .map((ch) => ch + ch)
              .join("")
          : raw;

      const r = Number.parseInt(expanded.slice(0, HEX_PAIR_STEP), HEX_RADIX);
      const g = Number.parseInt(
        expanded.slice(HEX_PAIR_STEP, HEX_PAIR_STEP * BLUE_CHANNEL_INDEX),
        HEX_RADIX,
      );
      const b = Number.parseInt(
        expanded.slice(HEX_PAIR_STEP * BLUE_CHANNEL_INDEX, LONG_HEX_LENGTH),
        HEX_RADIX,
      );

      if (expanded.length === LONG_HEXA_LENGTH) {
        const rawAlpha = Number.parseInt(
          expanded.slice(LONG_HEX_LENGTH, LONG_HEXA_LENGTH),
          HEX_RADIX,
        );
        const a =
          Math.round((rawAlpha / MAX_BYTE) * ALPHA_PRECISION) / ALPHA_PRECISION;
        return [r, g, b, a];
      }

      return [r, g, b];
    }

    const rgbMatch = RGB_PATTERN.exec(trimmed);
    if (rgbMatch?.[1]) {
      const parts = rgbMatch[1]
        .replace("/", " ")
        .split(/[\s,]+/)
        .filter(Boolean)
        .map(Number);

      const r = parts[RGB_CHANNEL_INDEX];
      const g = parts[GREEN_CHANNEL_INDEX];
      const b = parts[BLUE_CHANNEL_INDEX];
      const a = parts[ALPHA_CHANNEL_INDEX];

      if (
        r !== undefined &&
        g !== undefined &&
        b !== undefined &&
        !Number.isNaN(r) &&
        !Number.isNaN(g) &&
        !Number.isNaN(b)
      ) {
        if (a !== undefined && !Number.isNaN(a)) {
          return [r, g, b, a];
        }
        return [r, g, b];
      }
    }

    throw new Error(`Invalid CSS color: "${cssColor}"`);
  }

  /**
   * Converts a CSS color in hex, `rgb(...)`, or `rgba(...)` format to a hex string.
   *
   * @param cssColor - CSS color string in hex, `rgb`, or `rgba` format.
   * @returns Hex color string (`#rrggbb` or `#rrggbbaa`).
   *
   * @example
   * ```ts
   * Color.toHex("rgb(33, 150, 243)") // "#2196f3"
   * Color.toHex("rgb(33, 150, 243, 0.5)") // "#2196f380"
   * ```
   */
  static toHex(cssColor: string): string {
    const [r, g, b, a] = Color.toRgba(cssColor);
    const toByteHex = (value: number) =>
      Math.max(0, Math.min(MAX_BYTE, Math.round(value)))
        .toString(HEX_RADIX)
        .padStart(HEX_PAD_LENGTH, "0");

    const hex = `#${toByteHex(r)}${toByteHex(g)}${toByteHex(b)}`;
    if (a !== undefined) {
      return `${hex}${toByteHex(a * MAX_BYTE)}`;
    }

    return hex;
  }

  /**
   * Determines whether a CSS color is light based on its perceived luminance.
   *
   * @param cssColor - CSS color string in hex, `rgb`, or `rgba` format.
   * @returns `true` if the color is perceived as light, otherwise `false`.
   *
   * @example
   * ```ts
   * Color.isLight("#2196f3") // false
   * Color.isLight("rgb(206, 223, 237)") // true
   * ```
   */
  static isLight(cssColor: string): boolean {
    const [r, g, b] = Color.toRgba(cssColor);
    const luminance =
      (LUMINANCE_RED_WEIGHT * r +
        LUMINANCE_GREEN_WEIGHT * g +
        LUMINANCE_BLUE_WEIGHT * b) /
      MAX_BYTE;
    return luminance > LUMINANCE_THRESHOLD;
  }
}
