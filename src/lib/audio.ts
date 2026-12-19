import type {
  AudioSource,
  CreateAudioOptions,
  ResolvedAudioSource,
} from "../types";

export type {
  AudioSource,
  CreateAudioOptions,
  ResolvedAudioSource,
} from "../types";

const MIN_VOLUME = 0;
const MAX_VOLUME = 1;
const DEFAULT_PLAYBACK_RATE = 1;

/**
 * Utility class for resolving audio sources (URL, `File`, or `Blob`) and creating configured `HTMLAudioElement` instances.
 */
export class Audio {
  /**
   * Clamps a volume value into the valid `[0, 1]` range.
   *
   * @param volume - Desired volume level.
   * @returns Clamped volume between `0` and `1`.
   */
  static clampVolume(volume: number): number {
    if (!Number.isFinite(volume)) return MAX_VOLUME;
    return Math.min(MAX_VOLUME, Math.max(MIN_VOLUME, volume));
  }

  /**
   * Resolves a URL string, `File`, or `Blob` into a playable `src` URL and a `revoke` cleanup callback.
   *
   * @param source - Audio URL, `File`, or `Blob`.
   * @returns Resolved `{ src, revoke }` object, or `null` if the source is empty or cannot be resolved.
   *
   * @example
   * ```ts
   * const resolved = Audio.resolveSource(file)
   * // use resolved.src, then call resolved.revoke() on cleanup
   * ```
   */
  static resolveSource(
    source: AudioSource | null | undefined,
  ): ResolvedAudioSource | null {
    if (!source) return null;

    if (typeof source === "string") {
      const trimmed = source.trim();
      if (!trimmed) return null;
      return {
        src: trimmed,
        revoke: () => undefined,
      };
    }

    if (
      typeof URL === "undefined" ||
      typeof URL.createObjectURL !== "function"
    ) {
      return null;
    }

    const objectUrl = URL.createObjectURL(source);
    return {
      src: objectUrl,
      revoke: () => {
        URL.revokeObjectURL(objectUrl);
      },
    };
  }

  /**
   * Creates and configures an `HTMLAudioElement` from a URL, `File`, or `Blob`.
   *
   * @param source - Audio URL, `File`, or `Blob`.
   * @param options - Optional `volume`, `loop`, and `playbackRate` settings.
   * @returns `{ audio, revoke }` pair, or `null` in non-browser environments or for invalid sources.
   */
  static createElement(
    source: AudioSource | null | undefined,
    options: CreateAudioOptions = {},
  ): { audio: HTMLAudioElement; revoke: () => void } | null {
    if (typeof globalThis.Audio === "undefined") return null;

    const resolved = Audio.resolveSource(source);
    if (!resolved) return null;

    const audio = new globalThis.Audio(resolved.src);
    audio.volume = Audio.clampVolume(options.volume ?? MAX_VOLUME);
    audio.loop = options.loop ?? false;
    audio.playbackRate = options.playbackRate ?? DEFAULT_PLAYBACK_RATE;

    return {
      audio,
      revoke: resolved.revoke,
    };
  }
}
