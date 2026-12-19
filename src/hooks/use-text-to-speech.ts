"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createSpeechUtterance } from "../lib/create-speech-utterance";
import type {
  TextToSpeechError,
  TextToSpeechState,
  UseTextToSpeechOptions,
  UseTextToSpeechReturn,
} from "../types";

/**
 * Controls Web Speech API text-to-speech playback for the given text and options.
 *
 * @param params - Text, speech settings, and lifecycle event callbacks.
 * @returns Playback `state`, `error` details, and `play`, `pause`, `stop` controls.
 *
 * @example
 * ```tsx
 * const { state, error, play, pause, stop } = useTextToSpeech({ text: "Hello world" })
 * ```
 */
export function useTextToSpeech(
  params: UseTextToSpeechOptions,
): UseTextToSpeechReturn {
  const { text, language, voice, pitch = 1, rate = 1, volume = 1 } = params;

  const [state, setState] = useState<TextToSpeechState>("stop");
  const [error, setError] = useState<TextToSpeechError | null>(null);

  const callbacksRef = useRef(params);
  callbacksRef.current = params;

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const stateRef = useRef<TextToSpeechState>(state);
  stateRef.current = state;

  const stop = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    utteranceRef.current = null;
    window.speechSynthesis.cancel();
    setError(null);
    setState("stop");
  }, []);

  const pause = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!window.speechSynthesis.speaking || window.speechSynthesis.paused)
      return;
    window.speechSynthesis.pause();
    setState("pause");
  }, []);

  const play = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (stateRef.current === "pause" && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setState("playing");
      return;
    }

    window.speechSynthesis.cancel();
    setError(null);
    setState("play");

    const utterance = createSpeechUtterance({
      text,
      language,
      voice,
      pitch,
      rate,
      volume,
    });

    utterance.onstart = (event) => {
      if (utteranceRef.current !== utterance) return;
      setState("playing");
      callbacksRef.current.onStart?.(event);
    };

    utterance.onpause = (event) => {
      if (utteranceRef.current !== utterance) return;
      setState("pause");
      callbacksRef.current.onPause?.(event);
    };

    utterance.onresume = (event) => {
      if (utteranceRef.current !== utterance) return;
      setState("playing");
      callbacksRef.current.onResume?.(event);
    };

    utterance.onend = (event) => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      setState("stop");
      callbacksRef.current.onEnd?.(event);
    };

    utterance.onboundary = (event) => {
      if (utteranceRef.current !== utterance) return;
      callbacksRef.current.onBoundary?.(event);
    };

    utterance.onerror = (event) => {
      if (utteranceRef.current !== utterance) return;
      if (event.error === "canceled" || event.error === "interrupted") {
        setState("stop");
        return;
      }
      utteranceRef.current = null;
      setError({
        code: event.error,
        charIndex: event.charIndex,
        elapsedTime: event.elapsedTime,
      });
      setState("error");
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [text, language, voice, pitch, rate, volume]);

  useEffect(() => {
    return () => {
      if (typeof window === "undefined" || !("speechSynthesis" in window))
        return;
      if (utteranceRef.current) {
        utteranceRef.current = null;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return { state, error, play, pause, stop };
}
