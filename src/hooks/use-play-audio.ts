"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Audio } from "../lib/audio";
import type {
  AudioSource,
  UsePlayAudioOptions,
  UsePlayAudioReturn,
} from "../types";

export type {
  AudioSource,
  UsePlayAudioOptions,
  UsePlayAudioReturn,
} from "../types";

const DEFAULT_VOLUME = 1;
const DEFAULT_PLAYBACK_RATE = 1;

interface AudioEventHandlers {
  onLoadedMetadata: (duration: number) => void;
  onTimeUpdate: (time: number) => void;
  onPlaying: () => void;
  onPause: () => void;
  onEnded: () => void;
  onError: () => void;
}

function bindAudioEvents(
  audio: HTMLAudioElement,
  handlers: AudioEventHandlers,
): () => void {
  const handleLoadedMetadata = () =>
    handlers.onLoadedMetadata(
      Number.isFinite(audio.duration) ? audio.duration : 0,
    );
  const handleTimeUpdate = () => handlers.onTimeUpdate(audio.currentTime);
  const handlePause = () => {
    if (!audio.ended) handlers.onPause();
  };

  audio.addEventListener("loadedmetadata", handleLoadedMetadata);
  audio.addEventListener("timeupdate", handleTimeUpdate);
  audio.addEventListener("playing", handlers.onPlaying);
  audio.addEventListener("pause", handlePause);
  audio.addEventListener("ended", handlers.onEnded);
  audio.addEventListener("error", handlers.onError);

  return () => {
    audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    audio.removeEventListener("timeupdate", handleTimeUpdate);
    audio.removeEventListener("playing", handlers.onPlaying);
    audio.removeEventListener("pause", handlePause);
    audio.removeEventListener("ended", handlers.onEnded);
    audio.removeEventListener("error", handlers.onError);
  };
}

/**
 * Plays and controls audio from a URL string, `File`, or `Blob`, with automatic cleanup of object URLs and listeners.
 *
 * @param options - Optional default `source`, `volume`, `loop`, `playbackRate`, `onEnded`, and `onError` callbacks.
 * @returns Playback state (`isPlaying`, `isPaused`, `isLoading`, `currentSource`, `duration`, `currentTime`, `error`) and controls (`play`, `pause`, `resume`, `toggle`, `stop`, `seek`, `setVolume`).
 *
 * @example
 * ```tsx
 * const { isPlaying, toggle } = usePlayAudio()
 * return <button onClick={() => toggle("https://example.com/theme.mp3")}>{isPlaying ? "Pause" : "Play"}</button>
 * ```
 */
export function usePlayAudio(
  options: UsePlayAudioOptions = {},
): UsePlayAudioReturn {
  const {
    source: defaultSource = null,
    volume = DEFAULT_VOLUME,
    loop = false,
    playbackRate = DEFAULT_PLAYBACK_RATE,
    onEnded,
    onError,
  } = options;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const revokeRef = useRef<(() => void) | null>(null);
  const detachListenersRef = useRef<(() => void) | null>(null);
  const activeSourceRef = useRef<AudioSource | null>(null);
  const callbacksRef = useRef({ onEnded, onError });
  callbacksRef.current = { onEnded, onError };

  const [currentSource, setCurrentSource] = useState<AudioSource | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [error, setError] = useState<Error | null>(null);

  const cleanupAudio = useCallback(() => {
    detachListenersRef.current?.();
    detachListenersRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    revokeRef.current?.();
    revokeRef.current = null;
    activeSourceRef.current = null;
  }, []);

  const stop = useCallback(() => {
    cleanupAudio();
    setCurrentSource(null);
    setIsPlaying(false);
    setIsPaused(false);
    setIsLoading(false);
    setDuration(0);
    setCurrentTime(0);
  }, [cleanupAudio]);

  const pause = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
    setIsPaused(true);
  }, []);

  const resume = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setError(null);
    try {
      await audio.play();
      setIsPlaying(true);
      setIsPaused(false);
    } catch (err) {
      const playError =
        err instanceof Error
          ? err
          : new Error("Failed to resume audio playback");
      setError(playError);
      setIsPlaying(false);
      callbacksRef.current.onError?.(playError);
    }
  }, []);

  const failPlayback = useCallback(
    (err: unknown, fallbackMessage: string) => {
      const nextError = err instanceof Error ? err : new Error(fallbackMessage);
      setError(nextError);
      setIsLoading(false);
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentSource(null);
      cleanupAudio();
      callbacksRef.current.onError?.(nextError);
    },
    [cleanupAudio],
  );

  const play = useCallback(
    async (sourceOverride?: AudioSource | null) => {
      const targetSource =
        sourceOverride !== undefined ? sourceOverride : defaultSource;
      if (!targetSource) return stop();
      if (activeSourceRef.current === targetSource && audioRef.current)
        return resume();

      cleanupAudio();
      setError(null);

      const created = Audio.createElement(targetSource, {
        volume,
        loop,
        playbackRate,
      });
      if (!created)
        return failPlayback(
          null,
          "Unable to initialize audio for the provided source",
        );

      const { audio, revoke } = created;
      audioRef.current = audio;
      revokeRef.current = revoke;
      activeSourceRef.current = targetSource;
      setCurrentSource(targetSource);
      setIsLoading(true);
      setIsPlaying(false);
      setIsPaused(false);
      setDuration(0);
      setCurrentTime(0);

      detachListenersRef.current = bindAudioEvents(audio, {
        onLoadedMetadata: setDuration,
        onTimeUpdate: setCurrentTime,
        onPlaying: () => {
          setIsLoading(false);
          setIsPlaying(true);
          setIsPaused(false);
        },
        onPause: () => {
          setIsPlaying(false);
          setIsPaused(true);
        },
        onEnded: () => {
          stop();
          callbacksRef.current.onEnded?.();
        },
        onError: () =>
          failPlayback(null, "Failed to load or play audio source"),
      });

      try {
        await audio.play();
        setIsLoading(false);
        setIsPlaying(true);
        setIsPaused(false);
      } catch (err) {
        if (audioRef.current === audio)
          failPlayback(err, "Failed to play audio source");
      }
    },
    [
      cleanupAudio,
      defaultSource,
      failPlayback,
      loop,
      playbackRate,
      resume,
      stop,
      volume,
    ],
  );

  const toggle = useCallback(
    async (sourceOverride?: AudioSource | null) => {
      const targetSource =
        sourceOverride !== undefined ? sourceOverride : defaultSource;
      if (!targetSource) return stop();
      if (activeSourceRef.current === targetSource && isPlaying) return pause();
      await play(targetSource);
    },
    [defaultSource, isPlaying, pause, play, stop],
  );

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time)) return;
    const clamped = Math.max(
      0,
      Number.isFinite(audio.duration) ? Math.min(time, audio.duration) : time,
    );
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const setVolume = useCallback((nextVolume: number) => {
    if (!audioRef.current) return;
    audioRef.current.volume = Audio.clampVolume(nextVolume);
  }, []);

  useEffect(() => cleanupAudio, [cleanupAudio]);

  return {
    currentSource,
    isPlaying,
    isPaused,
    isLoading,
    duration,
    currentTime,
    error,
    play,
    pause,
    resume,
    toggle,
    stop,
    seek,
    setVolume,
  };
}
