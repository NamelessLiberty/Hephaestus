import type { UseTextToSpeechOptions } from "../types";

/**
 * Creates a configured `SpeechSynthesisUtterance` from `useTextToSpeech` options.
 *
 * @param options - Speech synthesis options.
 * @returns Configured `SpeechSynthesisUtterance` instance.
 *
 * @example
 * ```ts
 * const utterance = createSpeechUtterance({ text: "Hello world", rate: 1 })
 * ```
 */
export function createSpeechUtterance(
  options: Pick<
    UseTextToSpeechOptions,
    "text" | "language" | "voice" | "pitch" | "rate" | "volume"
  >,
): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(options.text);

  if (options.language) {
    utterance.lang = options.language;
  }
  if (options.voice) {
    utterance.voice = options.voice;
  }
  utterance.pitch = options.pitch ?? 1;
  utterance.rate = options.rate ?? 1;
  utterance.volume = options.volume ?? 1;

  return utterance;
}
