"use client"

import * as React from "react"
import { IconEye, IconEyeOff } from "../../icons"
import { cn } from "../../lib/utils"
import { Button } from "../button/button"
import type { PasswordMaskStyle } from "../password-input/password-input"

const DEFAULT_FIXED_MASK_LENGTH = 12

const PIXEL_SHAPE_PATHS = [
  "M8 2.2a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6Z",
  "M7.15 2.15a1.2 1.2 0 0 1 1.7 0l5 5a1.2 1.2 0 0 1 0 1.7l-5 5a1.2 1.2 0 0 1-1.7 0l-5-5a1.2 1.2 0 0 1 0-1.7l5-5Z",
  "M6.9 2.7a1.28 1.28 0 0 1 2.2 0l4.55 7.86A1.28 1.28 0 0 1 12.55 12.5H3.45a1.28 1.28 0 0 1-1.1-1.94L6.9 2.7Z",
  "M8 1.8c1.45 0 2.55.9 2.9 2.2 1.3.35 2.2 1.45 2.2 2.9 0 .4-.08.77-.22 1.1.14.33.22.7.22 1.1 0 1.45-.9 2.55-2.2 2.9-.35 1.3-1.45 2.2-2.9 2.2s-2.55-.9-2.9-2.2c-1.3-.35-2.2-1.45-2.2-2.9 0-.4.08-.77.22-1.1A3.05 3.05 0 0 1 2.9 6.9c0-1.45.9-2.55 2.2-2.9C5.45 2.7 6.55 1.8 8 1.8Z",
  "M4.6 2.6h6.8a2 2 0 0 1 2 2v6.8a2 2 0 0 1-2 2H4.6a2 2 0 0 1-2-2V4.6a2 2 0 0 1 2-2Z",
  "M7.1 2.05a1.8 1.8 0 0 1 1.8 0l3.7 2.13a1.8 1.8 0 0 1 .9 1.56v4.52a1.8 1.8 0 0 1-.9 1.56l-3.7 2.13a1.8 1.8 0 0 1-1.8 0L3.4 11.82a1.8 1.8 0 0 1-.9-1.56V5.74a1.8 1.8 0 0 1 .9-1.56l3.7-2.13Z",
] as const

/**
 * Renders geometric redaction glyphs without ever placing sensitive text in the DOM
 * and without relying on CSS blur filters.
 */
export function RedactionGlyphs({
  maskStyle = "pixel",
  length = DEFAULT_FIXED_MASK_LENGTH,
  className,
}: {
  maskStyle?: PasswordMaskStyle
  length?: number
  className?: string
}) {
  const count = Math.max(1, Math.min(64, length))
  return (
    <span
      aria-hidden="true"
      data-slot="redaction-glyphs"
      data-mask-style={maskStyle}
      className={cn(
        "inline-flex flex-wrap items-center select-none",
        maskStyle === "bars" || maskStyle === "pixel" ? "gap-1.5" : "gap-2",
        className
      )}
    >
      {Array.from({ length: count }, (_, idx) => {
        if (maskStyle === "pixel") {
          const d = PIXEL_SHAPE_PATHS[idx % PIXEL_SHAPE_PATHS.length]!
          return (
            <svg key={idx} viewBox="0 0 16 16" className="size-2.5 shrink-0 fill-current text-foreground/85">
              <path d={d} />
            </svg>
          )
        }
        if (maskStyle === "bars") {
          return <span key={idx} className="h-[3px] w-2.5 shrink-0 rounded-full bg-foreground/85" />
        }
        if (maskStyle === "blocks") {
          return <span key={idx} className="size-[7px] shrink-0 rounded-[2px] bg-foreground/85" />
        }
        if (maskStyle === "diamonds") {
          return <span key={idx} className="size-[6.5px] shrink-0 rotate-45 rounded-[1.5px] bg-foreground/85" />
        }
        return <span key={idx} className="size-2 shrink-0 rounded-full bg-foreground/85" />
      })}
    </span>
  )
}

/**
 * Props accepted by {@link RedactedBlock}.
 * Ensures secret content is never rendered into the DOM while redacted (no CSS blur).
 */
export interface RedactedBlockProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children"> {
  /** Content rendered ONLY when revealed. Never mounted into the DOM while redacted. */
  children: React.ReactNode
  /** Visual redaction glyph style. Defaults to `"pixel"`. */
  maskStyle?: PasswordMaskStyle
  /** Fixed glyph count when redacted so secret length is not leaked. Defaults to `12`. */
  fixedMaskLength?: number
  /** Number of visual rows of glyphs for multiline blocks. Defaults to `1`. */
  rows?: number
  /** Controlled visibility state. */
  revealed?: boolean
  /** Initial uncontrolled visibility state. Defaults to `false`. */
  defaultRevealed?: boolean
  /** Callback fired when visibility changes. */
  onRevealedChange?: (revealed: boolean) => void
  /** Whether to re-redact automatically when focus leaves the block. Defaults to `false`. */
  rehideOnBlur?: boolean
  /** Whether clicking the redacted placeholder reveals the content. Defaults to `true`. */
  clickToReveal?: boolean
  /** Show an explicit reveal/hide toggle button. Defaults to `true`. */
  showToggle?: boolean
  /** Accessible label describing the redacted content (e.g. `"Secure note"`). */
  label?: string
  /** Optional text for the reveal button / hint. Defaults to `"Reveal"`. */
  revealLabel?: string
  /** Optional text for the hide button. Defaults to `"Hide"`. */
  hideLabel?: string
}

export function RedactedBlock({
  children,
  maskStyle = "pixel",
  fixedMaskLength = DEFAULT_FIXED_MASK_LENGTH,
  rows = 1,
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  rehideOnBlur = false,
  clickToReveal = true,
  showToggle = true,
  label = "Redacted content",
  revealLabel = "Reveal",
  hideLabel = "Hide",
  className,
  onBlur,
  ...props
}: RedactedBlockProps) {
  const [internalRevealed, setInternalRevealed] = React.useState(defaultRevealed)
  const isControlled = revealedProp !== undefined
  const isRevealed = isControlled ? revealedProp : internalRevealed

  const setRevealed = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalRevealed(next)
      onRevealedChange?.(next)
    },
    [isControlled, onRevealedChange]
  )

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    onBlur?.(e)
    if (rehideOnBlur && isRevealed && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setRevealed(false)
    }
  }

  return (
    <div
      data-slot="redacted-block"
      data-revealed={isRevealed ? "true" : "false"}
      tabIndex={rehideOnBlur ? -1 : undefined}
      onBlur={handleBlur}
      className={cn(
        "relative flex items-start justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus-within:border-primary/60",
        className
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">
        {isRevealed ? (
          children
        ) : clickToReveal ? (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            aria-label={`${revealLabel} ${label}`}
            className="flex w-full cursor-pointer flex-col items-start gap-2 rounded text-start outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <span className="sr-only">{label} (hidden)</span>
            {Array.from({ length: Math.max(1, rows) }, (_, rowIdx) => (
              <RedactionGlyphs key={rowIdx} maskStyle={maskStyle} length={fixedMaskLength} />
            ))}
          </button>
        ) : (
          <div className="flex flex-col items-start gap-2" aria-label={`${label} (hidden)`}>
            {Array.from({ length: Math.max(1, rows) }, (_, rowIdx) => (
              <RedactionGlyphs key={rowIdx} maskStyle={maskStyle} length={fixedMaskLength} />
            ))}
          </div>
        )}
      </div>

      {showToggle && (
        <Button
          type="button"
          variant="ghost"
          size="s"
          iconOnly
          aria-label={isRevealed ? `${hideLabel} ${label}` : `${revealLabel} ${label}`}
          aria-pressed={isRevealed}
          onClick={() => setRevealed(!isRevealed)}
          className="shrink-0"
        >
          {isRevealed ? <IconEyeOff className="size-4" aria-hidden="true" /> : <IconEye className="size-4" aria-hidden="true" />}
        </Button>
      )}
    </div>
  )
}
