"use client";

import React, { useCallback, useRef, useState } from "react";
import { formatMediaTime, useMediaPlayer } from "./media-player-root";
import { cn } from "../../lib/utils";

export interface MediaPlayerScrubberProps {
  className?: string;
}

export function MediaPlayerScrubber({ className }: MediaPlayerScrubberProps) {
  const { state, durationOverride, chapters, seekTo } = useMediaPlayer();
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoverPercent, setHoverPercent] = useState<number | null>(null);

  const duration =
    durationOverride && durationOverride > 0
      ? durationOverride
      : state.duration;
  const progressPct =
    duration > 0 ? Math.min(100, (state.currentTime / duration) * 100) : 0;
  const bufferedPct =
    duration > 0 ? Math.min(100, (state.bufferedEnd / duration) * 100) : 0;

  const getTimeFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0 || duration <= 0) return { time: 0, pct: 0 };
      const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      return { time: pct * duration, pct: pct * 100 };
    },
    [duration],
  );

  const hoverTime =
    hoverPercent !== null && duration > 0
      ? (hoverPercent / 100) * duration
      : null;
  const hoverChapter =
    hoverTime !== null
      ? chapters.find(
          (ch) => hoverTime >= ch.startSec && hoverTime <= ch.endSec,
        )
      : undefined;

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Seek timeline"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(state.currentTime)}
      onMouseMove={(e) => {
        const { pct } = getTimeFromClientX(e.clientX);
        setHoverPercent(pct);
      }}
      onMouseLeave={() => setHoverPercent(null)}
      onClick={(e) => {
        e.stopPropagation();
        const { time } = getTimeFromClientX(e.clientX);
        seekTo(time);
      }}
      className={cn(
        "group h-5 relative flex w-full cursor-pointer items-center",
        className,
      )}
    >
      {hoverPercent !== null && hoverTime !== null && (
        <div
          className="-top-9 border-white/15 bg-black/90 px-2 py-1 text-xs font-medium text-white backdrop-blur pointer-events-none absolute -translate-x-1/2 rounded-md border shadow-lg"
          style={{ left: `${hoverPercent}%` }}
        >
          <span>{formatMediaTime(hoverTime)}</span>
          {hoverChapter ? (
            <span className="ml-1.5 text-white/70">· {hoverChapter.title}</span>
          ) : null}
        </div>
      )}

      <div className="h-1.5 bg-white/20 group-hover:h-2 relative w-full overflow-hidden rounded-full transition-all">
        <div
          className="inset-y-0 left-0 bg-white/35 absolute transition-all"
          style={{ width: `${bufferedPct}%` }}
        />
        <div
          className="inset-y-0 left-0 bg-primary absolute transition-all"
          style={{ width: `${progressPct}%` }}
        />
        {duration > 0 &&
          chapters.map((ch, idx) => {
            const leftPct = (ch.startSec / duration) * 100;
            if (leftPct <= 0 || leftPct >= 100) return null;
            return (
              <div
                key={`${ch.title}-${idx}`}
                className="inset-y-0 w-0.5 bg-black/70 absolute"
                style={{ left: `${leftPct}%` }}
              />
            );
          })}
      </div>

      <div
        className="size-3.5 bg-white shadow pointer-events-none absolute -translate-x-1/2 rounded-full transition-transform group-hover:scale-110"
        style={{ left: `${progressPct}%` }}
      />
    </div>
  );
}
