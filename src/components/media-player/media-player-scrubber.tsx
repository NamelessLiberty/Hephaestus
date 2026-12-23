"use client"

import React, { useCallback, useRef, useState } from "react"
import { formatMediaTime, useMediaPlayer } from "./media-player-root"
import { PERCENT_MAX } from "./constants"
import { useHephaestusI18n } from "../../providers/language-provider"
import { cn } from "../../lib/utils"

export interface MediaPlayerScrubberProps {
  className?: string
}

export function MediaPlayerScrubber({ className }: MediaPlayerScrubberProps) {
  const { state, durationOverride, chapters, seekTo } = useMediaPlayer()
  const { t, isRtl } = useHephaestusI18n()
  const trackRef = useRef<HTMLDivElement>(null)
  const [hoverPercent, setHoverPercent] = useState<number | null>(null)

  const duration = durationOverride && durationOverride > 0 ? durationOverride : state.duration
  const progressPct = duration > 0 ? Math.min(PERCENT_MAX, (state.currentTime / duration) * PERCENT_MAX) : 0
  const bufferedPct = duration > 0 ? Math.min(PERCENT_MAX, (state.bufferedEnd / duration) * PERCENT_MAX) : 0

  const getTimeFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect()
      if (!rect || rect.width <= 0 || duration <= 0) return { time: 0, pct: 0 }
      const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
      return { time: pct * duration, pct: pct * PERCENT_MAX }
    },
    [duration]
  )

  const hoverTime = hoverPercent !== null && duration > 0 ? (hoverPercent / PERCENT_MAX) * duration : null
  const hoverChapter = hoverTime !== null ? chapters.find((ch) => hoverTime >= ch.startSec && hoverTime <= ch.endSec) : undefined

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={t("media.seek")}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(state.currentTime)}
      onKeyDown={(e) => {
        if (duration <= 0) return
        const step = e.shiftKey ? 30 : 5
        const fwd = isRtl ? "ArrowLeft" : "ArrowRight"
        const bwd = isRtl ? "ArrowRight" : "ArrowLeft"
        if (e.key === fwd || e.key === "ArrowUp") {
          e.preventDefault()
          seekTo(Math.min(duration, state.currentTime + step))
        } else if (e.key === bwd || e.key === "ArrowDown") {
          e.preventDefault()
          seekTo(Math.max(0, state.currentTime - step))
        } else if (e.key === "Home") {
          e.preventDefault()
          seekTo(0)
        } else if (e.key === "End") {
          e.preventDefault()
          seekTo(duration)
        }
      }}
      onMouseMove={(e) => {
        const { pct } = getTimeFromClientX(e.clientX)
        setHoverPercent(pct)
      }}
      onMouseLeave={() => setHoverPercent(null)}
      onClick={(e) => {
        e.stopPropagation()
        const { time } = getTimeFromClientX(e.clientX)
        seekTo(time)
      }}
      className={cn("group h-5 relative flex w-full cursor-pointer items-center", className)}
    >
      {hoverPercent !== null && hoverTime !== null && (
        <div className="frost pointer-events-none absolute -top-9 -translate-x-1/2 rounded-(--radius-sm) px-2 py-1 text-xs font-medium text-foreground" style={{ insetInlineStart: `${hoverPercent}%` }}>
          <span className="tabular-nums">{formatMediaTime(hoverTime)}</span>
          {hoverChapter ? <span className="ms-1.5 text-muted-foreground">· {hoverChapter.title}</span> : null}
        </div>
      )}

      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/20 transition-all group-hover:h-2">
        <div className="absolute inset-y-0 start-0 bg-white/35 transition-all" style={{ width: `${bufferedPct}%` }} />
        <div className="absolute inset-y-0 start-0 bg-primary transition-all" style={{ width: `${progressPct}%` }} />
        {duration > 0 &&
          chapters.map((ch, idx) => {
            const leftPct = (ch.startSec / duration) * PERCENT_MAX
            if (leftPct <= 0 || leftPct >= PERCENT_MAX) return null
            return <div key={`${ch.title}-${idx}`} className="absolute inset-y-0 w-0.5 bg-black/70" style={{ insetInlineStart: `${leftPct}%` }} />
          })}
      </div>

      <div className="pointer-events-none absolute size-3.5 -translate-x-1/2 rounded-full bg-white shadow transition-transform group-hover:scale-110" style={{ insetInlineStart: `${progressPct}%` }} />
    </div>
  )
}
