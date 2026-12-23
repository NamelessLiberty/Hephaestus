"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import type { TextVariant } from "../text/text"

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const

export type NumberOdometerSize = "xs" | "s" | "m" | "l" | "xl" | "2xl" | "3xl"

export const numberOdometerVariants = cva("inline-flex items-baseline tabular-nums leading-none select-none", {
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
      "2xl": "text-2xl font-semibold",
      "3xl": "text-3xl font-bold",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "m",
  },
})

export interface NumberOdometerProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children" | "prefix">,
    VariantProps<typeof numberOdometerVariants> {
  /** Numeric value displayed and animated smoothly per digit. */
  value: number
  /** Locale passed to `Intl.NumberFormat`. */
  locale?: string
  /** Formatting options passed to `Intl.NumberFormat`. */
  formatOptions?: Intl.NumberFormatOptions
  /** Content rendered before the formatted number. */
  prefix?: React.ReactNode
  /** Content rendered after the formatted number. */
  suffix?: React.ReactNode
  /** Digit roll transition duration in milliseconds. Defaults to `500`. */
  duration?: number
  /** Delay stagger in milliseconds per digit place from right to left. Defaults to `20`. */
  stagger?: number
  /** When `true`, rolls digits from `0` into `value` on initial mount. Defaults to `false`. */
  animateOnMount?: boolean
  /** Color tone preset. Defaults to `"default"`. */
  variant?: TextVariant
  /** Font size preset. Defaults to `"m"`. */
  size?: NumberOdometerSize
}

interface DigitColumnProps {
  digit: number
  placeFromRight: number
  duration: number
  stagger: number
  animateEnter: boolean
}

function DigitColumn({ digit, placeFromRight, duration, stagger, animateEnter }: DigitColumnProps) {
  const [displayDigit, setDisplayDigit] = React.useState(() => (animateEnter ? 0 : digit))

  React.useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setDisplayDigit(digit)
    })
    return () => window.cancelAnimationFrame(id)
  }, [digit])

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1em] w-[1ch] overflow-hidden align-baseline"
    >
      <span
        className="flex flex-col will-change-transform motion-reduce:transition-none"
        style={{
          transform: `translate3d(0, -${displayDigit * 10}%, 0)`,
          transitionProperty: "transform",
          transitionDuration: `${duration}ms`,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: `${placeFromRight * stagger}ms`,
        }}
      >
        {DIGITS.map((n) => (
          <span key={n} className="flex h-[1em] items-center justify-center leading-none">
            {n}
          </span>
        ))}
      </span>
    </span>
  )
}

interface OdometerToken {
  key: string
  type: "digit" | "char"
  char: string
  digit: number
  placeFromRight: number
}

function tokenizeFormattedNumber(formatted: string): OdometerToken[] {
  const chars = Array.from(formatted)
  const reversed: OdometerToken[] = []
  let digitPlace = 0
  let sepIndex = 0

  for (let i = chars.length - 1; i >= 0; i--) {
    const ch = chars[i]!
    const code = ch.charCodeAt(0) - 48
    if (code >= 0 && code <= 9 && ch.length === 1) {
      reversed.push({
        key: `d-${digitPlace}`,
        type: "digit",
        char: ch,
        digit: code,
        placeFromRight: digitPlace,
      })
      digitPlace++
    } else {
      reversed.push({
        key: `c-${sepIndex}-${ch}`,
        type: "char",
        char: ch,
        digit: 0,
        placeFromRight: digitPlace,
      })
      sepIndex++
    }
  }

  return reversed.reverse()
}

/**
 * Mechanical odometer counter where each digit resides on a continuous vertical `0-9` wheel
 * and rolls smoothly into place without swapping DOM nodes.
 */
export function NumberOdometer({
  value,
  locale,
  formatOptions,
  prefix,
  suffix,
  duration = 500,
  stagger = 20,
  animateOnMount = false,
  variant = "default",
  size = "m",
  className,
  ...props
}: NumberOdometerProps) {
  const hasMountedRef = React.useRef(false)
  React.useEffect(() => {
    hasMountedRef.current = true
  }, [])

  const safeValue = Number.isFinite(value) ? value : 0
  const formatted = React.useMemo(() => {
    return new Intl.NumberFormat(locale, formatOptions).format(safeValue)
  }, [locale, formatOptions, safeValue])

  const tokens = React.useMemo(() => tokenizeFormattedNumber(formatted), [formatted])
  const shouldAnimateNew = hasMountedRef.current || animateOnMount

  return (
    <span
      data-slot="number-odometer"
      aria-label={`${typeof prefix === "string" ? prefix : ""}${formatted}${typeof suffix === "string" ? suffix : ""}`}
      className={cn(numberOdometerVariants({ variant, size }), className)}
      {...props}
    >
      {prefix ? <span className="inline-flex items-center">{prefix}</span> : null}
      <span className="inline-flex items-baseline" aria-hidden="true">
        {tokens.map((tok) =>
          tok.type === "digit" ? (
            <DigitColumn
              key={tok.key}
              digit={tok.digit}
              placeFromRight={tok.placeFromRight}
              duration={duration}
              stagger={stagger}
              animateEnter={shouldAnimateNew}
            />
          ) : (
            <span key={tok.key} className="inline-block whitespace-pre leading-none">
              {tok.char}
            </span>
          )
        )}
      </span>
      {suffix ? <span className="inline-flex items-center">{suffix}</span> : null}
    </span>
  )
}
