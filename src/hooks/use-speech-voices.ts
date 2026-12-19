"use client";

import { useEffect, useMemo, useState } from "react";
import type { UseSpeechVoicesOptions, UseSpeechVoicesReturn } from "../types";

/**
 * Returns the available Web Speech API voices and the default voice.
 *
 * @param params - Optional configuration to filter voices by `language`.
 * @returns The `voiceList` array and `defaultVoice` (or `null`).
 *
 * @example
 * ```tsx
 * const { voiceList, defaultVoice } = useSpeechVoices({ language: "en" })
 * ```
 */
export function useSpeechVoices(
  params: UseSpeechVoicesOptions = {},
): UseSpeechVoicesReturn {
  const { language } = params;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const syncVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    syncVoices();
    window.speechSynthesis.addEventListener("voiceschanged", syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", syncVoices);
    };
  }, []);

  const voiceList = useMemo(() => {
    if (!language) return voices;
    const prefix = language.toLowerCase();
    return voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(prefix),
    );
  }, [voices, language]);

  const defaultVoice = useMemo(
    () => voiceList.find((voice) => voice.default) ?? voiceList[0] ?? null,
    [voiceList],
  );

  return { voiceList, defaultVoice };
}
