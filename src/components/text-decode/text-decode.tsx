"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import type { TextAlign, TextSize, TextVariant, TextWeight } from "../text/text"

export type TextDecodeDirection = "start" | "end" | "center" | "random"
export type TextDecodeTrigger = "mount" | "hover" | "manual"
export type TextDecodeCharsetPreset = "alphanumeric" | "alpha" | "hex" | "binary" | "symbols"
export type TextDecodeElement = "span" | "p" | "div" | "h1" | "h2" | "h3" | "h4" | "code" | "strong" | "label"

const CHARSET_PRESETS: Record<TextDecodeCharsetPreset, string> = {
  alphanumeric: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",
  alpha: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  hex: "0123456789ABCDEF",
  binary: "01",
  symbols: "!@#$%^&*()_+-=[]{}|;:<>?/",
}

export const textDecodeVariants = cva("inline-block leading-relaxed transition-colors", {
  variants: {
    variant: {
      default: "text-(--foreground)",
      muted: "text-(--foreground)/75",
      dim: "text-(--color-grey-vibrant)",
      primary: "text-(--color-primary-vibrant)",
      secondary: "text-(--color-secondary-vibrant)",
      positive: "text-(--color-positive-vibrant)",
      warning: "text-(--color-warning-vibrant)",
      destructive: "text-(--color-negative-vibrant)",
      info: "text-(--color-info-vibrant)",
    },
    size: {
      xs: "text-xs",
      s: "text-sm",
      m: "text-base",
      l: "text-lg",
      xl: "text-xl",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    align: {
      start: "text-start",
      center: "text-center",
      end: "text-end",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "s",
    weight: "normal",
    align: "start",
  },
})

export interface TextDecodeProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children">,
    VariantProps<typeof textDecodeVariants> {
  /** Target string to scramble and resolve into place. */
  text?: string
  /** Optional string child used when `text` is omitted. */
  children?: React.ReactNode
  /** Semantic HTML element to render. Defaults to `"span"`. */
  as?: TextDecodeElement
  /** Decode animation duration in milliseconds. Defaults to `650`. */
  duration?: number
  /** Frame interval between glyph scrambles in milliseconds. Defaults to `35`. */
  interval?: number
  /** Order in which characters resolve. Defaults to `"start"`. */
  direction?: TextDecodeDirection
  /** When the decode sequence begins. Defaults to `"mount"`. */
  trigger?: TextDecodeTrigger
  /** When `true`, hovering the element replays the scramble sequence. Defaults to `false`. */
  replayOnHover?: boolean
  /** Controlled activation flag when `trigger="manual"`. Defaults to `true`. */
  active?: boolean
  /** Preset scramble glyph pool. Defaults to `"alphanumeric"`. */
  charsetPreset?: TextDecodeCharsetPreset
  /** Custom scramble character pool (overrides `charsetPreset`). */
  charset?: string
  /** Optional class applied to unresolved scrambling glyphs. */
  scrambledClassName?: string
  /** Callback fired once all characters finish resolving. */
  onComplete?: () => void
  /** Color tone preset. Defaults to `"default"`. */
  variant?: TextVariant
  /** Font size preset. Defaults to `"s"`. */
  size?: TextSize
  /** Font weight preset. Defaults to `"normal"`. */
  weight?: TextWeight
  /** Logical horizontal alignment. Defaults to `"start"`. */
  align?: TextAlign
}

function getResolveOrderValue(index: number, length: number, direction: TextDecodeDirection, randomSeeds: number[]): number {
  if (length <= 1) return 0
  if (direction === "end") return (length - 1 - index) / length
  if (direction === "center") {
    const mid = (length - 1) / 2
    return Math.abs(index - mid) / Math.max(mid, 1)
  }
  if (direction === "random") return randomSeeds[index] ?? index / length
  return index / length
}

/**
 * Animated text component that scrambles unresolved glyphs and resolves them cleanly into place.
 */
export function TextDecode({
  text,
  children,
  as = "span",
  duration = 650,
  interval = 35,
  direction = "start",
  trigger = "mount",
  replayOnHover = false,
  active = true,
  charsetPreset = "alphanumeric",
  charset,
  scrambledClassName,
  onComplete,
  variant = "default",
  size = "s",
  weight = "normal",
  align = "start",
  className,
  onMouseEnter,
  ...props
}: TextDecodeProps) {
  const target = React.useMemo(() => {
    if (typeof text === "string") return text
    if (typeof children === "string" || typeof children === "number") return String(children)
    return ""
  }, [text, children])

  const pool = React.useMemo(() => {
    const raw = charset && charset.length > 0 ? charset : CHARSET_PRESETS[charsetPreset]
    return Array.from(raw)
  }, [charset, charsetPreset])

  const targetChars = React.useMemo(() => Array.from(target), [target])
  const [runNonce, setRunNonce] = React.useState(0)
  const [rendered, setRendered] = React.useState<Array<{ char: string; resolved: boolean }>>(() =>
    targetChars.map((char) => ({ char, resolved: trigger === "hover" }))
  )

  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete

  const replay = React.useCallback(() => {
    setRunNonce((n) => n + 1)
  }, [])

  React.useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    if (prefersReducedMotion || targetChars.length === 0 || (trigger === "manual" && !active)) {
      setRendered(targetChars.map((char) => ({ char, resolved: true })))
      return
    }

    if (trigger === "hover" && runNonce === 0) {
      setRendered(targetChars.map((char) => ({ char, resolved: true })))
      return
    }

    const randomSeeds = targetChars.map(() => Math.random() * 0.92)
    let rafId = 0
    let startTime = 0
    let lastTick = -interval

    const step = (now: number) => {
      if (startTime === 0) startTime = now
      const elapsed = now - startTime
      const progress = duration <= 0 ? 1 : Math.min(1, elapsed / duration)

      if (progress >= 1) {
        setRendered(targetChars.map((char) => ({ char, resolved: true })))
        onCompleteRef.current?.()
        return
      }

      if (now - lastTick >= interval) {
        lastTick = now
        const next = targetChars.map((char, i) => {
          if (/\s/.test(char)) return { char, resolved: true }
          const threshold = getResolveOrderValue(i, targetChars.length, direction, randomSeeds)
          if (progress > threshold) {
            return { char, resolved: true }
          }
          const randomGlyph = pool[Math.floor(Math.random() * pool.length)] ?? char
          return { char: randomGlyph, resolved: false }
        })
        setRendered(next)
      }

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [targetChars, duration, interval, direction, trigger, active, runNonce, pool])

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (trigger === "hover" || replayOnHover) {
      replay()
    }
    onMouseEnter?.(e)
  }

  const Tag = as as React.ElementType

  return (
    <Tag
      data-slot="text-decode"
      aria-label={target}
      className={cn(textDecodeVariants({ variant, size, weight, align }), className)}
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      <span aria-hidden="true">
        {rendered.map((item, index) => (
          <span
            key={index}
            className={!item.resolved ? cn("opacity-75", scrambledClassName) : undefined}
          >
            {item.char}
          </span>
        ))}
      </span>
    </Tag>
  )
}
