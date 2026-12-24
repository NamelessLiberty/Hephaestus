"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { IconGripVertical, IconMaximize, IconX } from "../../icons"
import { Tooltip } from "../tooltip/tooltip"
import { TooltipContent } from "../tooltip/tooltip-content"
import { TooltipTrigger } from "../tooltip/tooltip-trigger"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { PIP_CLAMP_EDGE_PX, PIP_CLAMP_TOP_PX, PIP_DEFAULT_HEIGHT, PIP_DEFAULT_WIDTH, PIP_EDGE_PADDING_PX, PIP_MIN_HEIGHT, PIP_MIN_WIDTH, PIP_MIN_X_PX, PIP_MIN_Y_PX, PIP_TOP_BAR_OFFSET_PX } from "./constants"

export interface FloatingPipContainerProps {
  title: string
  subtitle?: string
  onExpand: () => void
  onClose: () => void
  children: React.ReactNode
  className?: string
}

export function FloatingPipContainer({ title, subtitle, onExpand, onClose, children, className }: FloatingPipContainerProps) {
  const { t } = useHephaestusI18n()
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    if (typeof window === "undefined") {
      return { x: PIP_EDGE_PADDING_PX, y: PIP_EDGE_PADDING_PX }
    }
    return {
      x: Math.max(PIP_MIN_X_PX, window.innerWidth - PIP_DEFAULT_WIDTH - PIP_EDGE_PADDING_PX),
      y: Math.max(PIP_MIN_Y_PX, window.innerHeight - PIP_DEFAULT_HEIGHT - PIP_EDGE_PADDING_PX),
    }
  })
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: PIP_DEFAULT_WIDTH,
    height: PIP_DEFAULT_HEIGHT,
  })

  const dragStateRef = useRef<{
    mode: "drag" | "resize"
    startX: number
    startY: number
    origX: number
    origY: number
    origW: number
    origH: number
  } | null>(null)

  const clampToViewport = useCallback((x: number, y: number, width: number, height: number) => {
    if (typeof window === "undefined") return { x, y, width, height }
    const maxW = Math.max(PIP_MIN_WIDTH, window.innerWidth - PIP_EDGE_PADDING_PX)
    const maxH = Math.max(PIP_MIN_HEIGHT, window.innerHeight - PIP_TOP_BAR_OFFSET_PX)
    const w = Math.max(PIP_MIN_WIDTH, Math.min(width, maxW))
    const h = Math.max(PIP_MIN_HEIGHT, Math.min(height, maxH))
    const cx = Math.max(PIP_CLAMP_EDGE_PX, Math.min(x, window.innerWidth - w - PIP_CLAMP_EDGE_PX))
    const cy = Math.max(PIP_CLAMP_TOP_PX, Math.min(y, window.innerHeight - h - PIP_CLAMP_EDGE_PX))
    return { x: cx, y: cy, width: w, height: h }
  }, [])

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const ds = dragStateRef.current
      if (!ds) return
      const dx = e.clientX - ds.startX
      const dy = e.clientY - ds.startY

      if (ds.mode === "drag") {
        const clamped = clampToViewport(ds.origX + dx, ds.origY + dy, ds.origW, ds.origH)
        setPos({ x: clamped.x, y: clamped.y })
      } else {
        const clamped = clampToViewport(ds.origX, ds.origY, ds.origW + dx, ds.origH + dy)
        setSize({ width: clamped.width, height: clamped.height })
      }
    }

    const onPointerUp = () => {
      dragStateRef.current = null
    }

    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
    }
  }, [clampToViewport])

  const startDrag = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return
    e.preventDefault()
    dragStateRef.current = {
      mode: "drag",
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      origW: size.width,
      origH: size.height,
    }
  }

  const startResize = (e: React.PointerEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragStateRef.current = {
      mode: "resize",
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      origW: size.width,
      origH: size.height,
    }
  }

  return (
    <div
      style={{
        left: pos.x,
        top: pos.y,
        width: size.width,
        height: size.height,
      }}
      className={cn("group rounded-xl border-white/20 bg-black shadow-2xl fixed z-50 flex flex-col overflow-hidden border", className)}
    >
      {/* Draggable Title Bar */}
      <div onPointerDown={startDrag} className="h-8 gap-2 border-white/10 bg-zinc-950/95 px-2.5 text-white flex shrink-0 cursor-grab items-center justify-between border-b active:cursor-grabbing">
        <div className="min-w-0 gap-1.5 flex items-center">
          <IconGripVertical className="size-3.5 text-white/40 shrink-0" />
          <span className="text-xs font-medium truncate">{title}</span>
          {subtitle && <span className="text-white/55 sm:inline hidden truncate text-[11px]">· {subtitle}</span>}
        </div>

        <div className="gap-1 flex shrink-0 items-center">
          <Tooltip>
            <TooltipTrigger>
              <button type="button" onClick={onExpand} aria-label="Expand player" className="size-6 text-white/80 hover:bg-white/15 hover:text-white inline-flex items-center justify-center rounded-md">
                <IconMaximize className="size-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Expand to Theater</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <button type="button" onClick={onClose} aria-label="Close Mini-Player" className="size-6 text-white/80 hover:bg-red-500/80 hover:text-white inline-flex items-center justify-center rounded-md">
                <IconX className="size-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Close Mini-Player</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Video + Full Controls Content */}
      <div className="min-h-0 bg-black relative flex-1">
        {children}

        {/* Bottom-Right Resize Handle */}
        <Tooltip>
          <TooltipTrigger className="end-0 bottom-0 absolute z-40">
            <div onPointerDown={startResize} aria-label={t("media.resizePip")} className="size-4 cursor-nwse-resize">
              <svg viewBox="0 0 16 16" className="text-white/50 hover:text-white size-full">
                <path d="M14 6L6 14M14 10L10 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </TooltipTrigger>
          <TooltipContent>{t("media.resizePip")}</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
