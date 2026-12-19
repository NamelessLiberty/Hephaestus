"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  PlayerAdapter,
  PlayerAudioTrack,
  PlayerChapter,
  PlayerStateSnapshot,
  PlayerSubtitleTrack,
} from "./player-adapter";
import { cn } from "../../lib/utils";

export function formatMediaTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export interface MediaPlayerContextValue {
  state: PlayerStateSnapshot;
  durationOverride?: number;
  chapters: PlayerChapter[];
  audioTracks: PlayerAudioTrack[];
  subtitleTracks: PlayerSubtitleTrack[];
  activeAudioIndex: number;
  activeSubtitleIndex: number | null;
  controlsVisible: boolean;
  isFullscreen: boolean;
  togglePlay: () => void;
  seekTo: (timeSec: number) => void;
  skipBy: (deltaSec: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  setPlaybackRate: (rate: number) => void;
  setAudioNormalization: (enabled: boolean) => void;
  promptRemotePlayback: () => Promise<void>;
  selectAudioTrack: (index: number) => void;
  selectSubtitleTrack: (index: number | null) => void;
  toggleFullscreen: () => void;
  toggleBrowserPip: () => Promise<void>;
  showControlsTemporarily: () => void;
}

const MediaPlayerContext = createContext<MediaPlayerContextValue | null>(null);

export function useMediaPlayer(): MediaPlayerContextValue {
  const ctx = useContext(MediaPlayerContext);
  if (!ctx) {
    throw new Error("useMediaPlayer must be used within <MediaPlayerRoot>");
  }
  return ctx;
}

export interface MediaPlayerRootProps {
  adapter: PlayerAdapter | null;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  durationOverride?: number;
  chapters?: PlayerChapter[];
  audioTracks?: PlayerAudioTrack[];
  subtitleTracks?: PlayerSubtitleTrack[];
  activeAudioIndex?: number;
  activeSubtitleIndex?: number | null;
  onSelectAudioTrack?: (index: number) => void;
  onSelectSubtitleTrack?: (index: number | null) => void;
  onSeekOverride?: (timeSec: number) => void;
  onTogglePlaybackInfo?: () => void;
  contextDevices?: Array<{
    id: string;
    deviceName: string;
    clientType: string;
  }>;
  onContinueOnDevice?: (deviceId: string) => void;
  onOpenContextMenu?: () => void;
  enableKeyboardShortcuts?: boolean;
  className?: string;
  children: React.ReactNode;
}

const INITIAL_STATE: PlayerStateSnapshot = {
  playing: false,
  paused: true,
  buffering: false,
  ended: false,
  currentTime: 0,
  duration: 0,
  bufferedEnd: 0,
  volume: 1,
  muted: false,
  playbackRate: 1,
  audioNormalization: false,
  hasLoadedMetadata: false,
  videoWidth: 0,
  videoHeight: 0,
  error: null,
};

export function MediaPlayerRoot({
  adapter,
  videoRef,
  durationOverride,
  chapters = [],
  audioTracks = [],
  subtitleTracks = [],
  activeAudioIndex = 0,
  activeSubtitleIndex = null,
  onSelectAudioTrack,
  onSelectSubtitleTrack,
  onSeekOverride,
  onTogglePlaybackInfo,
  contextDevices = [],
  onContinueOnDevice,
  onOpenContextMenu,
  enableKeyboardShortcuts = true,
  className,
  children,
}: MediaPlayerRootProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [state, setState] = useState<PlayerStateSnapshot>(
    () => adapter?.getState() ?? INITIAL_STATE,
  );
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!adapter) {
      setState(INITIAL_STATE);
      return;
    }
    setState(adapter.getState());
    return adapter.on("statechange", setState);
  }, [adapter]);

  const showControlsTemporarily = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      if (adapter?.getState().playing) {
        setControlsVisible(false);
      }
    }, 3000);
  }, [adapter]);

  const togglePlay = useCallback(() => {
    if (!adapter) return;
    if (adapter.getState().playing) {
      adapter.pause();
      setControlsVisible(true);
    } else {
      void adapter.play().catch(() => {});
      showControlsTemporarily();
    }
  }, [adapter, showControlsTemporarily]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = () => showControlsTemporarily();
    const onDomClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest("[data-player-ui]")) return;
      setCtxMenu((prev) => {
        if (prev) return null;
        togglePlay();
        return null;
      });
    };
    const onDomContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      onOpenContextMenu?.();
      const rect = el.getBoundingClientRect();
      setCtxMenu({
        x: Math.min(e.clientX - rect.left, Math.max(8, rect.width - 230)),
        y: Math.min(e.clientY - rect.top, Math.max(8, rect.height - 260)),
      });
      showControlsTemporarily();
    };
    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("touchstart", onMove, { passive: true });
    el.addEventListener("click", onDomClick);
    el.addEventListener("contextmenu", onDomContextMenu);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("touchstart", onMove);
      el.removeEventListener("click", onDomClick);
      el.removeEventListener("contextmenu", onDomContextMenu);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [showControlsTemporarily, togglePlay, onOpenContextMenu]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const seekTo = useCallback(
    (timeSec: number) => {
      if (onSeekOverride) {
        onSeekOverride(timeSec);
      } else {
        adapter?.seek(timeSec);
      }
      showControlsTemporarily();
    },
    [adapter, onSeekOverride, showControlsTemporarily],
  );

  const skipBy = useCallback(
    (deltaSec: number) => {
      const current = adapter?.getState().currentTime ?? 0;
      seekTo(Math.max(0, current + deltaSec));
    },
    [adapter, seekTo],
  );

  const setVolume = useCallback(
    (vol: number) => {
      adapter?.setVolume(vol);
      showControlsTemporarily();
    },
    [adapter, showControlsTemporarily],
  );

  const toggleMute = useCallback(() => {
    if (!adapter) return;
    adapter.setMuted(!adapter.getState().muted);
    showControlsTemporarily();
  }, [adapter, showControlsTemporarily]);

  const setPlaybackRate = useCallback(
    (rate: number) => {
      adapter?.setPlaybackRate(rate);
      showControlsTemporarily();
    },
    [adapter, showControlsTemporarily],
  );

  const setAudioNormalization = useCallback(
    (enabled: boolean) => {
      adapter?.setAudioNormalization?.(enabled);
      showControlsTemporarily();
    },
    [adapter, showControlsTemporarily],
  );

  const promptRemotePlayback = useCallback(async () => {
    if (adapter?.promptRemotePlayback) {
      await adapter.promptRemotePlayback();
    }
  }, [adapter]);

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void el.requestFullscreen().catch(() => {});
    }
  }, []);

  const toggleBrowserPip = useCallback(async () => {
    const video = videoRef?.current;
    if (!video || typeof document === "undefined") return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if ("requestPictureInPicture" in video) {
        await video.requestPictureInPicture();
      }
    } catch {
      /* ignored */
    }
  }, [videoRef]);

  useEffect(() => {
    if (!enableKeyboardShortcuts) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "arrowleft":
          e.preventDefault();
          skipBy(-10);
          break;
        case "arrowright":
          e.preventDefault();
          skipBy(10);
          break;
        case "j":
          e.preventDefault();
          skipBy(-10);
          break;
        case "l":
          e.preventDefault();
          skipBy(10);
          break;
        case "arrowup":
          e.preventDefault();
          setVolume(Math.min(2, (adapter?.getState().volume ?? 1) + 0.05));
          break;
        case "arrowdown":
          e.preventDefault();
          setVolume(Math.max(0, (adapter?.getState().volume ?? 1) - 0.05));
          break;
        case "m":
          e.preventDefault();
          toggleMute();
          break;
        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "c":
          if (subtitleTracks.length > 0 && onSelectSubtitleTrack) {
            e.preventDefault();
            onSelectSubtitleTrack(
              activeSubtitleIndex === null
                ? (subtitleTracks[0]?.index ?? null)
                : null,
            );
          }
          break;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    enableKeyboardShortcuts,
    togglePlay,
    skipBy,
    setVolume,
    adapter,
    toggleMute,
    toggleFullscreen,
    subtitleTracks,
    onSelectSubtitleTrack,
    activeSubtitleIndex,
  ]);

  const value: MediaPlayerContextValue = {
    state,
    durationOverride,
    chapters,
    audioTracks,
    subtitleTracks,
    activeAudioIndex,
    activeSubtitleIndex,
    controlsVisible,
    isFullscreen,
    togglePlay,
    seekTo,
    skipBy,
    setVolume,
    toggleMute,
    setPlaybackRate,
    setAudioNormalization,
    promptRemotePlayback,
    selectAudioTrack: (idx) => onSelectAudioTrack?.(idx),
    selectSubtitleTrack: (idx) => onSelectSubtitleTrack?.(idx),
    toggleFullscreen,
    toggleBrowserPip,
    showControlsTemporarily,
  };

  return (
    <MediaPlayerContext.Provider value={value}>
      <div
        ref={containerRef}
        onMouseLeave={() => {
          if (state.playing) setControlsVisible(false);
        }}
        className={cn(
          "bg-black text-white relative flex size-full items-center justify-center overflow-hidden select-none",
          !controlsVisible && state.playing && "cursor-none",
          className,
        )}
      >
        {children}

        {ctxMenu && (
          <div
            data-player-ui
            style={{ left: ctxMenu.x, top: ctxMenu.y }}
            onClick={(e) => e.stopPropagation()}
            className="w-56 rounded-xl border-white/15 bg-zinc-950/95 p-1.5 text-xs text-white shadow-2xl backdrop-blur absolute z-50 border"
          >
            <button
              type="button"
              onClick={() => {
                togglePlay();
                setCtxMenu(null);
              }}
              className="px-2.5 py-1.5 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
            >
              <span>{state.playing ? "Pause" : "Play"}</span>
              <span className="text-white/50 text-[10px]">Space</span>
            </button>
            <button
              type="button"
              onClick={() => {
                toggleMute();
                setCtxMenu(null);
              }}
              className="px-2.5 py-1.5 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
            >
              <span>{state.muted ? "Unmute" : "Mute"}</span>
              <span className="text-white/50 text-[10px]">M</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAudioNormalization(!state.audioNormalization);
                setCtxMenu(null);
              }}
              className="px-2.5 py-1.5 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
            >
              <span>Audio Normalization</span>
              <span className="text-primary text-[10px]">
                {state.audioNormalization ? "On" : "Off"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                toggleFullscreen();
                setCtxMenu(null);
              }}
              className="px-2.5 py-1.5 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
            >
              <span>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</span>
              <span className="text-white/50 text-[10px]">F</span>
            </button>
            {onContinueOnDevice && contextDevices.length > 0 && (
              <>
                <div className="my-1 border-white/10 border-t" />
                <div className="px-2.5 py-1 font-semibold tracking-wider text-white/45 text-[10px] uppercase">
                  Continue on Device
                </div>
                {contextDevices.slice(0, 4).map((dev) => (
                  <button
                    key={dev.id}
                    type="button"
                    onClick={() => {
                      onContinueOnDevice(dev.id);
                      setCtxMenu(null);
                    }}
                    className="gap-2 px-2.5 py-1.5 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
                  >
                    <span className="truncate">
                      Continue on {dev.deviceName}
                    </span>
                  </button>
                ))}
              </>
            )}
            {onTogglePlaybackInfo && (
              <>
                <div className="my-1 border-white/10 border-t" />
                <button
                  type="button"
                  onClick={() => {
                    onTogglePlaybackInfo();
                    setCtxMenu(null);
                  }}
                  className="px-2.5 py-1.5 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
                >
                  <span>Playback Info</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </MediaPlayerContext.Provider>
  );
}
