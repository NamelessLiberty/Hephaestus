"use client"

import * as React from "react"
import { IconX } from "../../icons"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import type { PriorityColor } from "../../types"
import { AlertContext } from "./alert-context"
import type { AlertContextValue } from "./alert-context"
import { Button } from "../button/button"

/**
 * Priority severity levels supported by {@link Alert}.
 */
export type AlertPriority = "none" | PriorityColor

/**
 * Class-variance-authority definition for {@link Alert}.
 */
export const alertVariants = cva(
  "gap-2.5 p-3 relative flex w-full items-center overflow-hidden rounded-(--radius-md) border bg-(--frost-bg) text-start text-foreground shadow-(--frost-highlight) backdrop-blur-(--frost-blur) backdrop-saturate-(--frost-saturate) transition-[opacity,transform,box-shadow,border-color] duration-150 has-[[data-slot=alert-controls]]:items-start has-[[data-slot=alert-header]+[data-slot=alert-body]]:items-start",
  {
    variants: {
      priority: {
        none: "border-(--frost-border) bg-(--frost-bg) [--alert-accent:var(--foreground)]",
        low: "border-(--alert-accent) bg-[color-mix(in_oklch,var(--frost-bg),var(--alert-accent)_var(--alert-frost-tint,22%))] [--alert-accent:var(--color-priority-low-vibrant)]",
        medium: "border-(--alert-accent) bg-[color-mix(in_oklch,var(--frost-bg),var(--alert-accent)_var(--alert-frost-tint,22%))] [--alert-accent:var(--color-priority-medium-vibrant)]",
        high: "border-(--alert-accent) bg-[color-mix(in_oklch,var(--frost-bg),var(--alert-accent)_var(--alert-frost-tint,22%))] [--alert-accent:var(--color-priority-high-vibrant)]",
        ultra: "border-(--alert-accent) bg-[color-mix(in_oklch,var(--frost-bg),var(--alert-accent)_var(--alert-frost-tint,22%))] [--alert-accent:var(--color-priority-ultra-vibrant)]",
      },
    },
    defaultVariants: {
      priority: "none",
    },
  }
)

/**
 * Props for {@link Alert}.
 */
export interface AlertProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
  /** Priority severity controlling vibrant color tokens, ARIA role, and default icon. Defaults to `"none"`. */
  priority?: AlertPriority
  /** Auto-dismiss timeout in milliseconds. Omit or pass `<= 0` for persistent alerts. */
  duration?: number
  /** Callback invoked when the alert is dismissed manually or after `duration` elapses. */
  onClose?: () => void
  /** Shows the default icon close button. Defaults to `true` when `onClose` is provided. */
  closable?: boolean
  /** Accessible label for the close button. Defaults to `"Close alert"`. */
  closeLabel?: string
  /** Controlled visibility state. When omitted, visibility is managed internally. */
  open?: boolean
  /** Initial visibility state for uncontrolled usage. Defaults to `true`. */
  defaultOpen?: boolean
  /** Pauses the `duration` countdown while hovering or focusing the alert. Defaults to `true`. */
  pauseOnHover?: boolean
  /** Displays a bottom countdown bar when `duration` is active. Defaults to `true`. */
  showProgress?: boolean
  /** Ref forwarded to the root `<div>` element. */
  ref?: React.Ref<HTMLDivElement>
}

function useAlertCountdown({ isOpen, duration, isPaused, dismiss }: { isOpen: boolean; duration?: number; isPaused: boolean; dismiss: () => void }) {
  const remainingRef = React.useRef<number>(duration ?? 0)
  const startedAtRef = React.useRef<number>(0)

  React.useEffect(() => {
    remainingRef.current = duration ?? 0
  }, [duration, isOpen])

  React.useEffect(() => {
    if (!isOpen || !duration || duration <= 0 || isPaused) {
      return undefined
    }

    startedAtRef.current = Date.now()
    const timeout = window.setTimeout(() => {
      dismiss()
    }, remainingRef.current)

    return () => {
      window.clearTimeout(timeout)
      const elapsed = Date.now() - startedAtRef.current
      remainingRef.current = Math.max(0, remainingRef.current - elapsed)
    }
  }, [isOpen, duration, isPaused, dismiss])
}

function AlertCloseButton({ closeLabel, onDismiss }: { closeLabel: string; onDismiss: () => void }) {
  return (
    <Button variant="icon" size="xs" aria-label={closeLabel} onClick={onDismiss} className="relative ms-auto shrink-0 text-current hover:bg-foreground/10 hover:text-current">
      <IconX />
    </Button>
  )
}

/**
 * Priority-driven frosted notification banner with timed auto-dismiss (`duration`)
 * rendered as a bottom countdown bar, `onClose` callbacks, and composable subcomponents.
 * Alerts containing {@link AlertControls} actions are automatically kept persistent.
 *
 * @example
 * ```tsx
 * <Alert priority="high" duration={5000} onClose={() => console.log("closed")}>
 *   <AlertIcon />
 *   <div className="min-w-0 flex-1 space-y-0.5">
 *     <AlertHeader>Deployment ready</AlertHeader>
 *     <AlertBody>Build #42 passed all checks.</AlertBody>
 *     <AlertControls>
 *       <Button size="xs" variant="outline">Inspect</Button>
 *     </AlertControls>
 *   </div>
 * </Alert>
 * ```
 */
export function Alert({
  className,
  priority = "none",
  duration,
  onClose,
  closable,
  closeLabel = "Close alert",
  open,
  defaultOpen = true,
  pauseOnHover = true,
  showProgress = true,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ref,
  ...props
}: AlertProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [isPaused, setIsPaused] = React.useState(false)
  const [hasControls, setHasControls] = React.useState(false)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen

  const effectiveDuration = hasControls ? undefined : duration

  const dismiss = React.useCallback(() => {
    if (!isControlled) {
      setInternalOpen(false)
    }
    onClose?.()
  }, [isControlled, onClose])

  useAlertCountdown({ isOpen, duration: effectiveDuration, isPaused, dismiss })

  const showCloseButton = closable ?? Boolean(onClose)

  const contextValue = React.useMemo<AlertContextValue>(
    () => ({
      priority,
      duration: effectiveDuration,
      isPaused,
      dismiss,
      canDismiss: showCloseButton || !isControlled,
      setHasControls,
    }),
    [priority, effectiveDuration, isPaused, dismiss, showCloseButton, isControlled]
  )

  if (!isOpen) {
    return null
  }

  const ariaRole = priority === "high" || priority === "ultra" ? "alert" : "status"

  const setPausedIfTimed = (paused: boolean) => {
    if (pauseOnHover && effectiveDuration && effectiveDuration > 0) setIsPaused(paused)
  }

  return (
    <AlertContext.Provider value={contextValue}>
      <div
        ref={ref}
        role={ariaRole}
        data-slot="alert"
        data-priority={priority}
        className={cn(alertVariants({ priority }), className)}
        onMouseEnter={(e) => {
          setPausedIfTimed(true)
          onMouseEnter?.(e)
        }}
        onMouseLeave={(e) => {
          setPausedIfTimed(false)
          onMouseLeave?.(e)
        }}
        onFocus={(e) => {
          setPausedIfTimed(true)
          onFocus?.(e)
        }}
        onBlur={(e) => {
          setPausedIfTimed(false)
          onBlur?.(e)
        }}
        {...props}
      >
        {children}

        {showCloseButton ? <AlertCloseButton closeLabel={closeLabel} onDismiss={dismiss} /> : null}

        {showProgress && effectiveDuration && effectiveDuration > 0 ? (
          <div key={effectiveDuration} aria-hidden="true" data-slot="alert-progress" className="inset-x-0 bottom-0 pointer-events-none absolute h-[3px] bg-foreground/10">
            <div
              className="alert-countdown-bar h-full w-full origin-left bg-(--alert-accent) rtl:origin-right"
              style={{
                animationDuration: `${effectiveDuration}ms`,
                animationPlayState: isPaused ? "paused" : "running",
              }}
            />
          </div>
        ) : null}
      </div>
    </AlertContext.Provider>
  )
}
