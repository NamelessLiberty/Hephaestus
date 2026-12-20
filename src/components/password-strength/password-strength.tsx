"use client"

import * as React from "react"
import { IconCheck, IconCircle } from "../../icons"
import { cn } from "../../lib/utils"

/**
 * Single requirement/improvement rule rendered by {@link PasswordStrength}.
 */
export interface PasswordStrengthRule {
  key: string
  label: string
  passed: boolean
}

/**
 * Props accepted by {@link PasswordStrength}.
 */
export interface PasswordStrengthProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Label shown on the left of the header row. Defaults to `"Password strength"`. */
  title?: string
  /** Human-readable strength rating label (e.g. `"Weak"`, `"Good"`, `"Very Strong"`). */
  strengthLabel: string
  /** Numeric score from `0` to `maxScore`. */
  score: number
  /** Number of segmented bars to render. Defaults to `5`. */
  maxScore?: number
  /** Checklist rules showing passed requirements and what can be improved. */
  rules?: readonly PasswordStrengthRule[]
  /** When `true`, only shows rules that have not passed yet. Defaults to `false`. */
  onlyShowImprovements?: boolean
  /** Whether to render the checklist rules below the strength bar. Defaults to `true`. */
  showRules?: boolean
  /** Blurs the improvement/checklist rules until hovered. Defaults to `false`. */
  blurRules?: boolean
  /** Optional seed string used to deterministically randomize rule order. */
  shuffleSeed?: string
}

const FNV_OFFSET_BASIS = 2166136261
const FNV_PRIME = 16777619
const LCG_MULTIPLIER = 1664525
const LCG_INCREMENT = 1013904223
const DEFAULT_MAX_SCORE = 5
const STRONG_RATIO_THRESHOLD = 0.8
const MEDIUM_RATIO_THRESHOLD = 0.6

function hashSeed(seed: string): number {
  let h = FNV_OFFSET_BASIS
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, FNV_PRIME)
  }
  return h >>> 0
}

function shuffleRulesWithSeed(rules: readonly PasswordStrengthRule[], seed: string): PasswordStrengthRule[] {
  const copy = [...rules]
  let state = hashSeed(seed) || 1
  for (let i = copy.length - 1; i > 0; i--) {
    state = (Math.imul(state, LCG_MULTIPLIER) + LCG_INCREMENT) >>> 0
    const j = state % (i + 1)
    const tmp = copy[i]!
    copy[i] = copy[j]!
    copy[j] = tmp
  }
  return copy
}

/**
 * Segmented password strength indicator with optional improvement checklist.
 */
export function PasswordStrength({
  title = "Password strength",
  strengthLabel,
  score,
  maxScore = DEFAULT_MAX_SCORE,
  rules,
  onlyShowImprovements = false,
  showRules = true,
  blurRules = false,
  shuffleSeed,
  className,
  ...props
}: PasswordStrengthProps) {
  const [isHovered, setIsHovered] = React.useState(false)
  const ratio = maxScore > 0 ? score / maxScore : 0
  const toneClass = ratio >= STRONG_RATIO_THRESHOLD ? "text-(--color-positive-vibrant)" : ratio >= MEDIUM_RATIO_THRESHOLD ? "text-(--color-warning-vibrant)" : "text-(--color-negative-vibrant)"
  const barClass = ratio >= STRONG_RATIO_THRESHOLD ? "bg-(--color-positive-vibrant)" : ratio >= MEDIUM_RATIO_THRESHOLD ? "bg-(--color-warning-vibrant)" : "bg-(--color-negative-vibrant)"

  const orderedRules = React.useMemo(() => {
    if (!rules || rules.length === 0) return []
    return shuffleSeed ? shuffleRulesWithSeed(rules, shuffleSeed) : rules
  }, [rules, shuffleSeed])

  const isMasked = blurRules && !isHovered
  const visibleRules = isMasked ? orderedRules.map((r) => ({ ...r, passed: false })) : onlyShowImprovements && !blurRules ? orderedRules.filter((r) => !r.passed) : orderedRules

  return (
    <div
      onMouseEnter={blurRules ? () => setIsHovered(true) : undefined}
      onMouseLeave={blurRules ? () => setIsHovered(false) : undefined}
      className={cn("gap-2.5 rounded-xl p-3 text-xs flex flex-col border border-(--border)/70 bg-(--accent)/30", className)}
      {...props}
    >
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-(--color-grey-vibrant)">{title}</span>
        <span className={cn("font-semibold", score > 0 ? toneClass : "text-(--color-grey-vibrant)")}>{strengthLabel}</span>
      </div>

      <div className="gap-1.5 flex items-center">
        {Array.from({ length: maxScore }, (_, idx) => {
          const level = idx + 1
          return <div key={level} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-200", score >= level ? barClass : "bg-(--border)/60")} />
        })}
      </div>

      {showRules && visibleRules.length > 0 && (
        <ul className={cn("gap-1.5 pt-0.5 sm:grid-cols-2 grid grid-cols-1 text-[11px]", blurRules && "transition-all duration-200", isMasked && "blur-sm select-none")}>
          {visibleRules.map((rule) => (
            <li key={rule.key} className={cn("gap-1.5 flex items-center transition-colors", rule.passed ? "font-medium text-(--foreground)" : "text-(--color-grey-vibrant)")}>
              {rule.passed ? <IconCheck className="size-3.5 shrink-0 text-(--color-positive-vibrant)" aria-hidden="true" /> : <IconCircle className="size-3.5 shrink-0 opacity-50" aria-hidden="true" />}
              <span>{rule.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
