import type {
  ClipboardDataType,
  ClipboardEventLike,
  ClipboardValueMap,
  ClipboardWriteInput,
} from "../types";

const MIME_MAP: Record<string, string> = {
  text: "text/plain",
  html: "text/html",
  image: "image/png",
  json: "application/json",
  uu5String: "text/x-uu5string",
  uu5Component: "application/x-uu5component",
};

const STANDARD_CLIPBOARD_MIMES = new Set([
  "text/plain",
  "text/html",
  "image/png",
]);

function resolveMimeType(type: ClipboardDataType): string {
  if (type in MIME_MAP) {
    return MIME_MAP[type] as string;
  }
  return `application/${type}`;
}

function isJsonType(type: ClipboardDataType): boolean {
  return type === "json" || type === "uu5Component" || type.startsWith("x-");
}

function toBlob(value: unknown, mime: string, parseAsJson: boolean): Blob {
  if (value instanceof Blob) return value;
  const text =
    parseAsJson && typeof value !== "string"
      ? JSON.stringify(value)
      : String(value);
  return new Blob([text], { type: mime });
}

function normalizeInput(input: ClipboardWriteInput): ClipboardValueMap {
  if (typeof input === "string") return { text: input };
  if (input instanceof Blob) return { image: input };
  return input;
}

/**
 * Utility class for reading and writing typed data on the system clipboard.
 */
export class Clipboard {
  /**
   * Reads typed data from a `"paste"` clipboard event.
   *
   * @param event - Clipboard `"paste"` event.
   * @param type - Format key to read (default `"text"`).
   * @returns The parsed clipboard value, or `undefined` if not present.
   *
   * @example
   * ```tsx
   * const html = Clipboard.read<string>(event, "html")
   * ```
   */
  static read<T = unknown>(
    event: ClipboardEventLike,
    type: ClipboardDataType = "text",
  ): T | undefined {
    const data = event.clipboardData;
    if (!data) return undefined;

    if (type === "image") {
      for (const item of Array.from(data.items ?? [])) {
        if (item.type.startsWith("image/")) {
          return (item.getAsFile() ?? undefined) as T | undefined;
        }
      }
      return undefined;
    }

    const mime = resolveMimeType(type);
    const candidates = STANDARD_CLIPBOARD_MIMES.has(mime)
      ? [mime]
      : [mime, `web ${mime}`];

    for (const candidate of candidates) {
      if (!data.types.includes(candidate)) continue;
      const raw = data.getData(candidate);
      if (!raw) continue;

      if (isJsonType(type)) {
        try {
          return JSON.parse(raw) as T;
        } catch {
          return raw as T;
        }
      }

      return raw as T;
    }

    return undefined;
  }

  /**
   * Writes text, an image `Blob`, or a map of formats (including `Promise` values) to the clipboard.
   *
   * @param textOrValueMap - String, PNG `Blob`, or format map to copy.
   * @param event - Optional `"copy"` event to preserve element focus.
   * @returns Resolves to `true` if copied successfully, otherwise `false`.
   *
   * @example
   * ```ts
   * const copied = await Clipboard.write("Hello, world!")
   * ```
   */
  static async write(
    textOrValueMap: ClipboardWriteInput,
    event?: ClipboardEventLike,
  ): Promise<boolean> {
    const valueMap = normalizeInput(textOrValueMap);
    const entries = Object.entries(valueMap).filter(
      ([, value]) => value !== undefined,
    );
    if (entries.length === 0) return false;

    const hasPromises = entries.some(([, value]) => value instanceof Promise);

    if (event?.clipboardData && !hasPromises) {
      try {
        event.preventDefault();
        for (const [key, value] of entries) {
          if (key === "image") continue;
          const type = key as ClipboardDataType;
          const mime = resolveMimeType(type);
          const serialized =
            isJsonType(type) && typeof value !== "string"
              ? JSON.stringify(value)
              : String(value);
          event.clipboardData.setData(mime, serialized);
        }
        return true;
      } catch {
        return false;
      }
    }

    if (typeof navigator === "undefined" || !("clipboard" in navigator)) {
      return false;
    }

    try {
      if (
        typeof ClipboardItem !== "undefined" &&
        typeof navigator.clipboard.write === "function"
      ) {
        const itemRecord: Record<string, Blob | Promise<Blob>> = {};

        for (const [key, value] of entries) {
          const type = key as ClipboardDataType;
          const mime = resolveMimeType(type);
          const itemKey = STANDARD_CLIPBOARD_MIMES.has(mime)
            ? mime
            : `web ${mime}`;
          const parseAsJson = isJsonType(type);

          itemRecord[itemKey] =
            value instanceof Promise
              ? value.then((resolved) => toBlob(resolved, mime, parseAsJson))
              : toBlob(value, mime, parseAsJson);
        }

        await navigator.clipboard.write([new ClipboardItem(itemRecord)]);
        return true;
      }

      const textValue = valueMap.text;
      if (
        textValue !== undefined &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        const resolvedText =
          textValue instanceof Promise ? await textValue : textValue;
        await navigator.clipboard.writeText(resolvedText);
        return true;
      }

      return false;
    } catch {
      return false;
    }
  }
}
