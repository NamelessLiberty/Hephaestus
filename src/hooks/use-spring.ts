"use client"

import * as React from "react"

import { SPRING_DEFAULT_DAMPING, SPRING_DEFAULT_RESPONSE, stepSpring } from "../lib/physics"
import type { SpringParams } from "../lib/physics"
import { useMediaPreferences } from "./use-media-preferences"

const MS_PER_SECOND = 1000

export interface UseSpringOptions extends SpringParams {
  initialValue?: number
  onUpdate?: (value: number) => void
  onRest?: (value: number) => void
}

/**
 * Interruptible 1D spring animation hook powered by `requestAnimationFrame`.
 * Always animates from the live presentation value and blends velocity on re-target.
 * Automatically snaps/cross-fades when `prefers-reduced-motion: reduce` is active.
 */
export function useSpring(options: UseSpringOptions = {}) {
  const {
    initialValue = 0,
    damping = SPRING_DEFAULT_DAMPING,
    response = SPRING_DEFAULT_RESPONSE,
    onUpdate,
    onRest,
  } = options

  const { reducedMotion } = useMediaPreferences()
  const stateRef = React.useRef({ value: initialValue, velocity: 0 })
  const targetRef = React.useRef(initialValue)
  const paramsRef = React.useRef<SpringParams>({ damping, response })
  const rafRef = React.useRef<number | null>(null)
  const lastTimeRef = React.useRef<number>(0)
  const callbacksRef = React.useRef({ onUpdate, onRest })

  paramsRef.current = { damping, response }
  callbacksRef.current = { onUpdate, onRest }

  const stop = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  const setImmediate = React.useCallback(
    (value: number, velocity = 0) => {
      stop()
      stateRef.current = { value, velocity }
      targetRef.current = value
      callbacksRef.current.onUpdate?.(value)
    },
    [stop]
  )

  const animateTo = React.useCallback(
    (target: number, override?: SpringParams & { velocity?: number }) => {
      targetRef.current = target
      if (override?.velocity !== undefined) {
        stateRef.current.velocity = override.velocity
      }
      if (reducedMotion || typeof window === "undefined") {
        setImmediate(target, 0)
        callbacksRef.current.onRest?.(target)
        return
      }
      if (override) {
        paramsRef.current = {
          damping: override.damping ?? damping,
          response: override.response ?? response,
        }
      }
      if (rafRef.current !== null) return

      lastTimeRef.current = performance.now()
      const tick = (now: number) => {
        const dt = (now - lastTimeRef.current) / MS_PER_SECOND
        lastTimeRef.current = now
        const { state, settled } = stepSpring(stateRef.current, targetRef.current, paramsRef.current, dt)
        stateRef.current = state
        callbacksRef.current.onUpdate?.(state.value)
        if (settled) {
          rafRef.current = null
          callbacksRef.current.onRest?.(state.value)
          return
        }
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    },
    [damping, reducedMotion, response, setImmediate]
  )

  React.useEffect(() => stop, [stop])

  return {
    getValue: () => stateRef.current.value,
    getVelocity: () => stateRef.current.velocity,
    animateTo,
    setImmediate,
    stop,
  }
}
