/**
 * Apple Design fluid physics primitives (WWDC 2018 *Designing Fluid Interfaces*).
 */

export const TAP_HYSTERESIS_PX = 10
export const DRAG_THRESHOLD_PX = 10
export const SPRING_DEFAULT_DAMPING = 1.0
export const SPRING_FLICK_DAMPING = 0.8
export const SPRING_DEFAULT_RESPONSE = 0.35
export const DECELERATION_NORMAL = 0.998
export const DECELERATION_SNAPPY = 0.99
export const RUBBERBAND_CONSTANT = 0.55

const MS_PER_SECOND = 1000
const MIN_RESPONSE_S = 0.05
const MAX_FRAME_DT_S = 0.064
const TWO_PI = Math.PI * 2
const MIN_VELOCITY_WINDOW_MS = 1
const MAX_VELOCITY_HISTORY_MS = 100
const MAX_VELOCITY_SAMPLES = 6
const REST_EPSILON = 0.01

export interface PointerSample {
  value: number
  time: number
}

export interface SpringParams {
  /** Damping ratio: `1.0` = critically damped (no bounce), `~0.8` = subtle momentum bounce. */
  damping?: number
  /** Response time in seconds (lower = snappier). Default `0.35`. */
  response?: number
}

export interface SpringState {
  value: number
  velocity: number
}

/**
 * Exponential momentum projection (Apple's exact scroll deceleration formula).
 */
export function projectMomentum(initialVelocityPxPerSec: number, decelerationRate = DECELERATION_NORMAL): number {
  return (initialVelocityPxPerSec / MS_PER_SECOND) * (decelerationRate / (1 - decelerationRate))
}

/**
 * Hyperbolic rubber-band resistance at soft boundaries.
 */
export function rubberband(overshoot: number, dimension: number, constant = RUBBERBAND_CONSTANT): number {
  const safeDim = Math.max(1, dimension)
  return (overshoot * safeDim * constant) / (safeDim + constant * Math.abs(overshoot))
}

/**
 * Normalizes gesture velocity by remaining distance for APIs expecting relative velocity.
 */
export function relativeVelocity(gestureVelocity: number, current: number, target: number): number {
  const distance = target - current
  if (Math.abs(distance) < REST_EPSILON) return 0
  return gestureVelocity / distance
}

/**
 * Computes instantaneous velocity (px/s) from a short sliding window of pointer samples.
 */
export function computePointerVelocity(samples: PointerSample[]): number {
  if (samples.length < 2) return 0
  const last = samples[samples.length - 1]
  if (!last) return 0
  let first = samples[0]
  if (!first) return 0
  for (let i = samples.length - 2; i >= 0; i--) {
    const candidate = samples[i]
    if (candidate && last.time - candidate.time <= MAX_VELOCITY_HISTORY_MS) {
      first = candidate
    } else {
      break
    }
  }
  const dtMs = last.time - first.time
  if (dtMs < MIN_VELOCITY_WINDOW_MS) return 0
  return ((last.value - first.value) / dtMs) * MS_PER_SECOND
}

/**
 * Appends a sample to a bounded pointer velocity buffer.
 */
export function pushPointerSample(samples: PointerSample[], value: number, time: number): void {
  samples.push({ value, time })
  while (samples.length > MAX_VELOCITY_SAMPLES) {
    samples.shift()
  }
}

/**
 * Converts Apple's designer-friendly (damping ratio, response) pair to physical (stiffness, damping) coefficients.
 */
export function toPhysicsSpring({ damping = SPRING_DEFAULT_DAMPING, response = SPRING_DEFAULT_RESPONSE }: SpringParams = {}) {
  const safeResponse = Math.max(MIN_RESPONSE_S, response)
  const omega = TWO_PI / safeResponse
  const stiffness = omega * omega
  const dampingCoeff = 2 * damping * omega
  return { stiffness, damping: dampingCoeff }
}

/**
 * Advances a 1D spring by `dt` seconds using semi-implicit Euler integration.
 */
export function stepSpring(state: SpringState, target: number, params: SpringParams, dtSeconds: number): { state: SpringState; settled: boolean } {
  const clampedDt = Math.min(dtSeconds, MAX_FRAME_DT_S)
  const { stiffness, damping } = toPhysicsSpring(params)
  const displacement = state.value - target
  const acceleration = -stiffness * displacement - damping * state.velocity
  const nextVelocity = state.velocity + acceleration * clampedDt
  const nextValue = state.value + nextVelocity * clampedDt

  const settled = Math.abs(nextValue - target) < REST_EPSILON && Math.abs(nextVelocity) < REST_EPSILON
  if (settled) {
    return { state: { value: target, velocity: 0 }, settled: true }
  }
  return { state: { value: nextValue, velocity: nextVelocity }, settled: false }
}

/**
 * Selects the snap point nearest to a projected endpoint.
 */
export function nearestSnapPoint(projected: number, snapPoints: readonly number[]): number {
  if (snapPoints.length === 0) return projected
  let best = snapPoints[0] ?? projected
  let bestDist = Math.abs(projected - best)
  for (let i = 1; i < snapPoints.length; i++) {
    const point = snapPoints[i]
    if (point === undefined) continue
    const dist = Math.abs(projected - point)
    if (dist < bestDist) {
      best = point
      bestDist = dist
    }
  }
  return best
}
