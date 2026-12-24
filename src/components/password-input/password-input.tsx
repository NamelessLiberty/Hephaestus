"use client"

import * as React from "react"
import { IconEye, IconEyeOff } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { InputGroup } from "../input-group/input-group"
import { InputGroupAddon } from "../input-group/input-group-addon"
import { InputGroupButton } from "../input-group/input-group-button"
import type { InputGroupEffect, InputGroupSize } from "../input-group/input-group-context"
import { InputGroupInput } from "../input-group/input-group-input"
import type { InputGroupInputProps } from "../input-group/input-group-input"
import { Tooltip } from "../tooltip/tooltip"
import { TooltipContent } from "../tooltip/tooltip-content"
import { TooltipTrigger } from "../tooltip/tooltip-trigger"

/**
 * Visual mask style used when the password is hidden.
 * - `"pixel"`: Google Pixel-style mixed Material You shapes cycling by position (default)
 * - `"diamonds"`: rotated faceted squares
 * - `"blocks"`: compact rounded squircles
 * - `"bars"`: minimal horizontal dashes
 * - `"dots"`: native browser password circles
 */
export type PasswordMaskStyle = "pixel" | "diamonds" | "blocks" | "bars" | "dots"

/**
 * Props accepted by {@link PasswordInput}.
 */
export interface PasswordInputProps extends Omit<InputGroupInputProps, "type" | "size" | "effect"> {
  /** Group size preset. Defaults to `"m"`. */
  size?: InputGroupSize
  /** Group surface effect. Defaults to `"none"`. */
  effect?: InputGroupEffect
  /** Visual redaction style when hidden. Defaults to `"pixel"`. */
  maskStyle?: PasswordMaskStyle
  /** Fixed number of redaction glyphs displayed whenever the password is non-empty (prevents leaking password length). Defaults to `12`. Pass `0` to match actual character length. */
  fixedMaskLength?: number
  /** Controlled visibility state. */
  revealed?: boolean
  /** Initial uncontrolled visibility state. Defaults to `false`. */
  defaultRevealed?: boolean
  /** Callback fired when visibility is toggled. */
  onRevealedChange?: (revealed: boolean) => void
  /** Automatically reveals the value while the input is focused and hides on blur. Defaults to `false`. */
  revealOnFocus?: boolean
  /** Whether to render the eye visibility toggle button. Defaults to `!revealOnFocus`. */
  showToggle?: boolean
  /** Optional leading addon content inside the group. */
  startAdornment?: React.ReactNode
  /** Optional trailing addon content rendered before the visibility toggle. */
  endAdornment?: React.ReactNode
  /** Optional class name applied to the outer {@link InputGroup}. */
  groupClassName?: string
}

const MAX_VISIBLE_GLYPHS = 64
const DEFAULT_FIXED_MASK_LENGTH = 12

const PIXEL_SHAPE_PATHS = [
  // 0: Soft Circle
  "M8 2.2a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6Z",
  // 1: Soft Diamond (4-point gem)
  "M7.15 2.15a1.2 1.2 0 0 1 1.7 0l5 5a1.2 1.2 0 0 1 0 1.7l-5 5a1.2 1.2 0 0 1-1.7 0l-5-5a1.2 1.2 0 0 1 0-1.7l5-5Z",
  // 2: Rounded Triangle (soft delta)
  "M6.9 2.7a1.28 1.28 0 0 1 2.2 0l4.55 7.86A1.28 1.28 0 0 1 12.55 12.5H3.45a1.28 1.28 0 0 1-1.1-1.94L6.9 2.7Z",
  // 3: Material You Clover / Scallop
  "M8 1.8c1.45 0 2.55.9 2.9 2.2 1.3.35 2.2 1.45 2.2 2.9 0 .4-.08.77-.22 1.1.14.33.22.7.22 1.1 0 1.45-.9 2.55-2.2 2.9-.35 1.3-1.45 2.2-2.9 2.2s-2.55-.9-2.9-2.2c-1.3-.35-2.2-1.45-2.2-2.9 0-.4.08-.77.22-1.1A3.05 3.05 0 0 1 2.9 6.9c0-1.45.9-2.55 2.2-2.9C5.45 2.7 6.55 1.8 8 1.8Z",
  // 4: Rounded Squircle
  "M4.6 2.6h6.8a2 2 0 0 1 2 2v6.8a2 2 0 0 1-2 2H4.6a2 2 0 0 1-2-2V4.6a2 2 0 0 1 2-2Z",
  // 5: Soft Hexagon
  "M7.1 2.05a1.8 1.8 0 0 1 1.8 0l3.7 2.13a1.8 1.8 0 0 1 .9 1.56v4.52a1.8 1.8 0 0 1-.9 1.56l-3.7 2.13a1.8 1.8 0 0 1-1.8 0L3.4 11.82a1.8 1.8 0 0 1-.9-1.56V5.74a1.8 1.8 0 0 1 .9-1.56l3.7-2.13Z",
] as const

function PixelMaskGlyph({ index, selected }: { index: number; selected: boolean }) {
  const d = PIXEL_SHAPE_PATHS[index % PIXEL_SHAPE_PATHS.length]!
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn(
        "size-[10px] shrink-0 fill-current transition-[transform,color] duration-150 motion-safe:animate-[hephaestus-glyph-pop_160ms_var(--ease-expressive)]",
        selected ? "scale-110 text-primary" : "text-foreground/90"
      )}
    >
      <path d={d} />
    </svg>
  )
}

function getMaskGlyphClass(maskStyle: Exclude<PasswordMaskStyle, "dots" | "pixel">, selected: boolean): string {
  const color = selected ? "bg-primary scale-110" : "bg-foreground/90"
  if (maskStyle === "bars") {
    return cn("h-[3px] w-2.5 shrink-0 rounded-full transition-[transform,background-color] duration-150", color)
  }
  if (maskStyle === "blocks") {
    return cn("size-[7px] shrink-0 rounded-[2px] transition-[transform,background-color] duration-150", color)
  }
  return cn("size-[6.5px] shrink-0 rotate-45 rounded-[1.5px] transition-[transform,background-color] duration-150", color)
}

/**
 * Secret/password input built on {@link InputGroup} with an accessible show/hide toggle
 * and customizable geometric redaction glyphs (`pixel`, `diamonds`, `blocks`, `bars`, or native `dots`).
 */
export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  {
    size,
    effect,
    maskStyle = "pixel",
    fixedMaskLength = DEFAULT_FIXED_MASK_LENGTH,
    revealed: revealedProp,
    defaultRevealed = false,
    onRevealedChange,
    revealOnFocus = false,
    showToggle = !revealOnFocus,
    startAdornment,
    endAdornment,
    groupClassName,
    disabled,
    invalid,
    className,
    value,
    defaultValue,
    onFocus,
    onBlur,
    onChange,
    onSelect,
    onKeyUp,
    onClick,
    ...props
  },
  forwardedRef
) {
  const { t } = useHephaestusI18n()
  const innerRef = React.useRef<HTMLInputElement | null>(null)
  const [internalRevealed, setInternalRevealed] = React.useState(defaultRevealed)
  const [isFocused, setIsFocused] = React.useState(false)
  const [uncontrolledLength, setUncontrolledLength] = React.useState(() =>
    defaultValue !== undefined ? String(defaultValue).length : 0
  )
  const [selection, setSelection] = React.useState<{ start: number; end: number }>({ start: 0, end: 0 })

  const isControlled = revealedProp !== undefined
  const isRevealed = isControlled ? revealedProp : internalRevealed
  const useCustomMask = !isRevealed && maskStyle !== "dots"

  const length = value !== undefined ? String(value).length : uncontrolledLength
  const useFixedMask = fixedMaskLength > 0
  const visibleCount = length === 0 ? 0 : useFixedMask ? fixedMaskLength : Math.min(length, MAX_VISIBLE_GLYPHS)

  const assignRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      innerRef.current = node
      if (typeof forwardedRef === "function") {
        forwardedRef(node)
      } else if (forwardedRef) {
        forwardedRef.current = node
      }
      if (node && value === undefined) {
        setUncontrolledLength(node.value.length)
      }
    },
    [forwardedRef, value]
  )

  const syncSelection = React.useCallback((el: HTMLInputElement | null) => {
    if (!el) return
    const nextLen = el.value.length
    setSelection({
      start: Math.min(el.selectionStart ?? nextLen, nextLen),
      end: Math.min(el.selectionEnd ?? nextLen, nextLen),
    })
    if (value === undefined) {
      setUncontrolledLength(nextLen)
    }
  }, [value])

  const setRevealedState = (next: boolean) => {
    if (!isControlled) {
      setInternalRevealed(next)
    }
    onRevealedChange?.(next)
  }

  const toggleRevealed = () => setRevealedState(!isRevealed)

  const showMaskOverlay = useCustomMask && (length > 0 || isFocused)
  const caretIndex = useFixedMask ? visibleCount : Math.min(selection.end, visibleCount)
  const hasSelection = selection.end > selection.start
  const glyphPaddingClass = size === "s" ? "px-2.5" : size === "l" ? "px-4" : "px-3.5"

  return (
    <InputGroup size={size} effect={effect} disabled={disabled} invalid={invalid} className={groupClassName}>
      {startAdornment && <InputGroupAddon align="inline-start">{startAdornment}</InputGroupAddon>}

      <div className="relative flex min-w-0 flex-1 items-center">
        <InputGroupInput
          ref={assignRef}
          type={isRevealed ? "text" : "password"}
          value={value}
          defaultValue={defaultValue}
          className={cn(
            useCustomMask && length > 0 && "text-transparent caret-transparent selection:bg-transparent selection:text-transparent",
            useCustomMask && length === 0 && "caret-transparent",
            className
          )}
          onFocus={(e) => {
            setIsFocused(true)
            syncSelection(e.currentTarget)
            if (revealOnFocus) setRevealedState(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setIsFocused(false)
            if (revealOnFocus) setRevealedState(false)
            onBlur?.(e)
          }}
          onChange={(e) => {
            syncSelection(e.currentTarget)
            onChange?.(e)
          }}
          onSelect={(e) => {
            syncSelection(e.currentTarget)
            onSelect?.(e)
          }}
          onKeyUp={(e) => {
            syncSelection(e.currentTarget)
            onKeyUp?.(e)
          }}
          onClick={(e) => {
            syncSelection(e.currentTarget)
            onClick?.(e)
          }}
          {...props}
        />

        {showMaskOverlay && (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 flex items-center overflow-hidden select-none",
              glyphPaddingClass
            )}
          >
            <div className={cn("flex min-w-0 items-center", maskStyle === "bars" ? "gap-1.5" : maskStyle === "pixel" ? "gap-1.5" : "gap-2", visibleCount > 24 && "ms-auto")}>
              {Array.from({ length: visibleCount }, (_, idx) => {
                const isSelected = hasSelection && (useFixedMask || (idx >= selection.start && idx < selection.end))
                const showCaretBefore = !useFixedMask && isFocused && !hasSelection && caretIndex === idx
                return (
                  <React.Fragment key={idx}>
                    {showCaretBefore && <span className="h-4 w-[1.5px] shrink-0 rounded-full bg-primary motion-safe:animate-[hephaestus-caret-blink_1s_step-end_infinite]" />}
                    {maskStyle === "pixel" ? (
                      <PixelMaskGlyph index={idx} selected={isSelected} />
                    ) : (
                      <span className={cn(getMaskGlyphClass(maskStyle, isSelected), "motion-safe:animate-[hephaestus-glyph-pop_140ms_var(--ease-spring)]")} />
                    )}
                  </React.Fragment>
                )
              })}
              {isFocused && !hasSelection && (useFixedMask || caretIndex >= visibleCount) && (
                <span className="h-4 w-[1.5px] shrink-0 rounded-full bg-primary motion-safe:animate-[hephaestus-caret-blink_1s_step-end_infinite]" />
              )}
            </div>
          </div>
        )}
      </div>

      {endAdornment && <InputGroupAddon align="inline-end">{endAdornment}</InputGroupAddon>}
      {showToggle && (
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger>
              <InputGroupButton
                type="button"
                variant="ghost"
                size="icon-xs"
                onMouseDown={(e) => e.preventDefault()}
                onClick={toggleRevealed}
                aria-label={isRevealed ? t("common.hidePassword") : t("common.showPassword")}
                aria-pressed={isRevealed}
              >
                {isRevealed ? <IconEyeOff className="size-3.5" aria-hidden="true" /> : <IconEye className="size-3.5" aria-hidden="true" />}
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>{isRevealed ? t("common.hidePassword") : t("common.showPassword")}</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
})
