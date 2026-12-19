const DEFAULT_ID_LENGTH = 32;
const MIN_ID_LENGTH = 8;
const HEX_RADIX = 16;
const HEX_PAD_LENGTH = 2;
const HEX_CHARS_PER_BYTE = 2;
const BYTE_RANGE = 256;

/**
 * Utility class for string manipulation, formatting, and ID generation.
 */
export class String {
  /**
   * Capitalizes the first character of a string.
   *
   * @param text - Input string.
   * @returns String with its first character converted to uppercase.
   *
   * @example
   * ```ts
   * String.capitalize("hello") // "Hello"
   * ```
   */
  static capitalize(text: string): string {
    if (!text) return text;
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /**
   * Formats a message using `%s`/`%d`, `{0}`/`{1}`, or `${key}` placeholders.
   *
   * @param message - Template string with a single placeholder style.
   * @param parameters - Positional values or a single key-value record.
   * @returns Formatted string.
   *
   * @example
   * ```ts
   * String.format("The user %s is %d years old.", "John Black", 18)
   * String.format("The user {0} is {1} year old.", "John Black", 18)
   * String.format("The user ${name} is ${age} year old.", { name: "John Black", age: 18 })
   * ```
   */
  static format(message: string, ...parameters: unknown[]): string {
    if (parameters.length === 0) return message;

    const first = parameters[0];
    if (
      /\$\{[^}]+\}/.test(message) &&
      typeof first === "object" &&
      first !== null &&
      !Array.isArray(first)
    ) {
      const record = first as Record<string, unknown>;
      return message.replace(/\$\{([^}]+)\}/g, (match, key: string) =>
        key in record ? globalThis.String(record[key]) : match,
      );
    }

    if (/\{\d+\}/.test(message)) {
      return message.replace(/\{(\d+)\}/g, (match, indexStr: string) => {
        const index = Number(indexStr);
        return index < parameters.length
          ? globalThis.String(parameters[index])
          : match;
      });
    }

    if (/%[sd]/.test(message)) {
      let index = 0;
      return message.replace(/%([sd])/g, (match, specifier: string) => {
        if (index >= parameters.length) return match;
        const value = parameters[index++];
        return specifier === "d"
          ? globalThis.String(Number(value))
          : globalThis.String(value);
      });
    }

    return message;
  }

  /**
   * Generates a lowercase hexadecimal ID of at least `8` characters.
   *
   * @param length - Desired ID length (default `32`, minimum `8`).
   * @returns Lowercase hexadecimal string.
   *
   * @example
   * ```ts
   * String.generateId() // e.g. "84a73795556204d22aeae0e5adf03ab1"
   * ```
   */
  static generateId(length = DEFAULT_ID_LENGTH): string {
    const targetLength = Math.max(MIN_ID_LENGTH, Math.floor(length));
    const byteLength = Math.ceil(targetLength / HEX_CHARS_PER_BYTE);
    const bytes = new Uint8Array(byteLength);

    if (
      typeof crypto !== "undefined" &&
      typeof crypto.getRandomValues === "function"
    ) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < byteLength; i++) {
        bytes[i] = Math.floor(Math.random() * BYTE_RANGE);
      }
    }

    let result = "";
    for (const byte of bytes) {
      result += byte.toString(HEX_RADIX).padStart(HEX_PAD_LENGTH, "0");
    }
    return result.slice(0, targetLength);
  }

  /**
   * Removes all accents (diacritics) from the provided string.
   *
   * @param text - Input string.
   * @returns String with diacritical marks stripped.
   *
   * @example
   * ```ts
   * String.stripAccents("Příliš žluťoučký kůň") // "Prilis zlutoucky kun"
   * ```
   */
  static stripAccents(text: string): string {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
}
