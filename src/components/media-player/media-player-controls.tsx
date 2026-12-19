"use client";

import React, { useState } from "react";
import {
  IconAppWindow,
  IconBroadcast,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconMaximize,
  IconMinimize,
  IconPlayerPause,
  IconPlayerPlay,
  IconSettings,
  IconVolume,
  IconVolumeOff,
} from "../../icons";
import { formatMediaTime, useMediaPlayer } from "./media-player-root";
import { MediaPlayerScrubber } from "./media-player-scrubber";
import { cn } from "../../lib/utils";

const PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];

export interface MediaPlayerControlsProps {
  title?: string;
  subtitle?: string;
  onEnterMiniPlayer?: () => void;
  onCastClick?: () => void;
  rightExtra?: React.ReactNode;
  leftExtra?: React.ReactNode;
  className?: string;
}

export function MediaPlayerControls({
  title,
  subtitle,
  onEnterMiniPlayer,
  onCastClick,
  rightExtra,
  leftExtra,
  className,
}: MediaPlayerControlsProps) {
  const {
    state,
    durationOverride,
    audioTracks,
    subtitleTracks,
    activeAudioIndex,
    activeSubtitleIndex,
    controlsVisible,
    isFullscreen,
    togglePlay,
    skipBy,
    setVolume,
    toggleMute,
    setPlaybackRate,
    setAudioNormalization,
    promptRemotePlayback,
    selectAudioTrack,
    selectSubtitleTrack,
    toggleFullscreen,
    toggleBrowserPip,
  } = useMediaPlayer();

  const [menuOpen, setMenuOpen] = useState<
    "none" | "settings" | "audio" | "subtitles"
  >("none");
  const [countdownMode, setCountdownMode] = useState(true);
  const totalDuration =
    durationOverride && durationOverride > 0
      ? durationOverride
      : state.duration;
  const remainingSec = Math.max(0, totalDuration - state.currentTime);
  const effectiveRemainingSec =
    state.playbackRate > 0 ? remainingSec / state.playbackRate : remainingSec;
  const endsAtStr =
    totalDuration > 0 && remainingSec > 0
      ? new Date(Date.now() + effectiveRemainingSec * 1000).toLocaleTimeString(
          [],
          { hour: "2-digit", minute: "2-digit" },
        )
      : null;

  return (
    <div
      data-player-ui
      onClick={(e) => e.stopPropagation()}
      className={cn(
        "inset-x-0 bottom-0 gap-2 from-black/90 via-black/55 px-4 pb-3 pt-10 pointer-events-auto absolute z-20 flex flex-col bg-gradient-to-t to-transparent transition-opacity duration-200",
        controlsVisible ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      {(title || subtitle) && (
        <div className="mb-0.5 gap-2 text-xs text-white/80 flex items-baseline justify-between truncate">
          <div className="min-w-0 gap-2 flex items-baseline truncate">
            {title && <span className="font-semibold text-white">{title}</span>}
            {subtitle && (
              <span className="text-white/65 truncate">{subtitle}</span>
            )}
          </div>
          {endsAtStr && (
            <span className="text-white/65 shrink-0 text-[11px]">
              Ends at {endsAtStr}
            </span>
          )}
        </div>
      )}

      {/* Playbar matching 0:01  [======●--------]  -2:06:00 */}
      <div className="gap-3 flex items-center">
        <span className="text-xs text-white/90 shrink-0 font-mono">
          {formatMediaTime(state.currentTime)}
        </span>
        <MediaPlayerScrubber className="flex-1" />
        <button
          type="button"
          onClick={() => setCountdownMode((v) => !v)}
          title="Click to toggle remaining / total duration"
          className="text-xs text-white/90 hover:text-white shrink-0 font-mono"
        >
          {countdownMode
            ? `-${formatMediaTime(remainingSec)}`
            : formatMediaTime(totalDuration)}
        </button>
      </div>

      <div className="gap-2 relative flex items-center justify-between">
        {/* Left: Volume + Ends at */}
        <div className="min-w-0 gap-1.5 flex flex-1 items-center">
          <div className="group/vol gap-1.5 flex items-center">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={state.muted ? "Unmute" : "Mute"}
              className="size-8 text-white/90 hover:bg-white/15 inline-flex items-center justify-center rounded-lg"
            >
              {state.muted || state.volume === 0 ? (
                <IconVolumeOff className="size-4" />
              ) : (
                <IconVolume className="size-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={2}
              step={0.05}
              value={state.muted ? 0 : state.volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="h-1 w-16 accent-white sm:block sm:w-20 hidden cursor-pointer"
            />
            {state.volume > 1 && !state.muted && (
              <span className="text-white/80 sm:inline hidden font-mono text-[10px]">
                {Math.round(state.volume * 100)}%
              </span>
            )}
          </div>

          {!title && endsAtStr && (
            <span className="ml-2 text-white/65 sm:inline hidden truncate text-[11px]">
              Ends at {endsAtStr}
            </span>
          )}

          {leftExtra}
        </div>

        {/* Center: Playback Controls */}
        <div className="gap-1.5 flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => skipBy(-10)}
            title="Rewind 10s (← / J)"
            aria-label="Rewind 10 seconds"
            className="h-8 gap-0.5 px-2 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white inline-flex items-center rounded-lg"
          >
            <IconChevronLeft className="size-4" />
            <span>10s</span>
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={state.playing ? "Pause" : "Play"}
            className="size-9 text-white hover:bg-white/15 inline-flex items-center justify-center rounded-lg"
          >
            {state.playing ? (
              <IconPlayerPause className="size-5" />
            ) : (
              <IconPlayerPlay className="size-5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => skipBy(10)}
            title="Forward 10s (→ / L)"
            aria-label="Forward 10 seconds"
            className="h-8 gap-0.5 px-2 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white inline-flex items-center rounded-lg"
          >
            <span>10s</span>
            <IconChevronRight className="size-4" />
          </button>
        </div>

        {/* Right Controls */}
        <div className="gap-1 flex flex-1 items-center justify-end">
          {rightExtra}

          {audioTracks.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setMenuOpen((m) => (m === "audio" ? "none" : "audio"))
              }
              className={cn(
                "h-8 px-2.5 text-xs font-medium text-white/90 hover:bg-white/15 inline-flex items-center rounded-lg",
                menuOpen === "audio" && "bg-white/20",
              )}
            >
              Audio
            </button>
          )}

          {subtitleTracks.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setMenuOpen((m) => (m === "subtitles" ? "none" : "subtitles"))
              }
              className={cn(
                "h-8 px-2.5 text-xs font-medium text-white/90 hover:bg-white/15 inline-flex items-center rounded-lg",
                (menuOpen === "subtitles" || activeSubtitleIndex !== null) &&
                  "bg-white/20 text-white",
              )}
            >
              Subtitles
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              setMenuOpen((m) => (m === "settings" ? "none" : "settings"))
            }
            title="Playback Speed"
            aria-label="Playback Settings"
            className={cn(
              "size-8 text-white/90 hover:bg-white/15 inline-flex items-center justify-center rounded-lg",
              menuOpen === "settings" && "bg-white/20",
            )}
          >
            <IconSettings className="size-4" />
          </button>

          {onCastClick && (
            <button
              type="button"
              onClick={onCastClick}
              title="Cast to Device"
              aria-label="Cast to Device"
              className="size-8 text-white/85 hover:bg-white/15 hover:text-white inline-flex items-center justify-center rounded-lg"
            >
              <IconBroadcast className="size-4" />
            </button>
          )}

          {onEnterMiniPlayer && (
            <button
              type="button"
              onClick={onEnterMiniPlayer}
              title="Mini-Player (Floating Corner PiP)"
              aria-label="Minimize to Floating Mini-Player"
              className="size-8 text-white/90 hover:bg-white/15 inline-flex items-center justify-center rounded-lg"
            >
              <IconAppWindow className="size-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => void toggleBrowserPip()}
            title="OS Picture-in-Picture"
            aria-label="Picture in Picture"
            className="size-8 text-white/75 hover:bg-white/15 hover:text-white sm:inline-flex hidden items-center justify-center rounded-lg"
          >
            <span className="font-bold tracking-tight text-[10px]">PiP</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Fullscreen (F)"
            aria-label="Toggle Fullscreen"
            className="size-8 text-white/90 hover:bg-white/15 inline-flex items-center justify-center rounded-lg"
          >
            {isFullscreen ? (
              <IconMinimize className="size-4" />
            ) : (
              <IconMaximize className="size-4" />
            )}
          </button>
        </div>

        {/* Settings Popover (Speed + Audio Normalization) */}
        {menuOpen === "settings" && (
          <div className="bottom-11 right-0 w-52 rounded-xl border-white/15 bg-zinc-950/95 p-2 shadow-2xl backdrop-blur absolute z-30 border">
            <div className="px-2 py-1 font-semibold tracking-wider text-white/50 text-[11px] uppercase">
              Audio
            </div>
            <button
              type="button"
              onClick={() => setAudioNormalization(!state.audioNormalization)}
              className="mb-1.5 px-2 py-1.5 text-xs text-white/90 hover:bg-white/10 flex w-full items-center justify-between rounded-lg"
            >
              <span>Normalize Audio</span>
              {state.audioNormalization && (
                <IconCheck className="size-3.5 text-primary" />
              )}
            </button>
            <div className="border-white/10 px-2 pb-1 pt-2 font-semibold tracking-wider text-white/50 border-t text-[11px] uppercase">
              Speed
            </div>
            {PLAYBACK_RATES.map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => {
                  setPlaybackRate(rate);
                  setMenuOpen("none");
                }}
                className="px-2 py-1.5 text-xs text-white/90 hover:bg-white/10 flex w-full items-center justify-between rounded-lg"
              >
                <span>{rate === 1 ? "Normal (1x)" : `${rate}x`}</span>
                {state.playbackRate === rate && (
                  <IconCheck className="size-3.5 text-primary" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Audio Tracks Popover */}
        {menuOpen === "audio" && audioTracks.length > 0 && (
          <div className="bottom-11 right-0 max-h-72 w-64 gap-1 rounded-xl border-white/15 bg-zinc-950/95 p-2.5 shadow-2xl backdrop-blur absolute z-30 flex flex-col overflow-y-auto border">
            <div className="px-2 py-1 font-semibold tracking-wider text-white/50 text-[11px] uppercase">
              Audio Tracks
            </div>
            {audioTracks.map((track) => (
              <button
                key={`aud-${track.index}`}
                type="button"
                onClick={() => {
                  selectAudioTrack(track.index);
                  setMenuOpen("none");
                }}
                className="px-2 py-1.5 text-xs text-white/90 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
              >
                <span className="truncate">{track.label}</span>
                {activeAudioIndex === track.index && (
                  <IconCheck className="size-3.5 text-primary shrink-0" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Subtitles Popover */}
        {menuOpen === "subtitles" && subtitleTracks.length > 0 && (
          <div className="bottom-11 right-0 max-h-72 w-64 gap-1 rounded-xl border-white/15 bg-zinc-950/95 p-2.5 shadow-2xl backdrop-blur absolute z-30 flex flex-col overflow-y-auto border">
            <div className="px-2 py-1 font-semibold tracking-wider text-white/50 text-[11px] uppercase">
              Subtitles
            </div>
            <button
              type="button"
              onClick={() => {
                selectSubtitleTrack(null);
                setMenuOpen("none");
              }}
              className="px-2 py-1.5 text-xs text-white/90 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
            >
              <span>Off</span>
              {activeSubtitleIndex === null && (
                <IconCheck className="size-3.5 text-primary shrink-0" />
              )}
            </button>
            {subtitleTracks.map((track) => (
              <button
                key={`sub-${track.index}`}
                type="button"
                onClick={() => {
                  selectSubtitleTrack(track.index);
                  setMenuOpen("none");
                }}
                className="px-2 py-1.5 text-xs text-white/90 hover:bg-white/10 flex w-full items-center justify-between rounded-lg text-left"
              >
                <span className="truncate">{track.label}</span>
                {activeSubtitleIndex === track.index && (
                  <IconCheck className="size-3.5 text-primary shrink-0" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
