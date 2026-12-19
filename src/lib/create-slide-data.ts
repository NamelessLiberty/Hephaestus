import type {
  SlideData,
  SlideDirectionType,
  SlidePoint,
  SlidePointerType,
} from "../types";

const FAST_SPEED_THRESHOLD = 0.5;
const LONG_LENGTH_THRESHOLD = 100;
const QUARTER_CIRCLE_DEG = 90;
const HALF_CIRCLE_DEG = 180;
const FULL_CIRCLE_DEG = 360;
const DEGREES_PER_HOUR = 30;
const CLOCK_HOURS = 12;

/**
 * Computes slide metrics from a starting point and a DOM `PointerEvent`.
 *
 * @param start - The starting {@link SlidePoint}.
 * @param event - The current or ending `PointerEvent`.
 * @returns Computed {@link SlideData} metrics.
 *
 * @example
 * ```ts
 * const data = createSlideData(startPoint, pointerEvent)
 * ```
 */
export function createSlideData(
  start: SlidePoint,
  event: PointerEvent,
): SlideData {
  const end: SlidePoint = {
    x: event.clientX,
    y: event.clientY,
    time: new Date(),
  };

  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.hypot(dx, dy);
  const duration = Math.max(0, end.time.getTime() - start.time.getTime());
  const speed = duration > 0 ? length / duration : 0;

  const rawAngle =
    dx === 0 && dy === 0 ? 0 : (Math.atan2(dy, dx) * HALF_CIRCLE_DEG) / Math.PI;
  const angle = rawAngle === -HALF_CIRCLE_DEG ? HALF_CIRCLE_DEG : rawAngle;

  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);
  let type: SlideDirectionType = null;
  if (absDx > absDy) type = "horizontal";
  else if (absDy > absDx) type = "vertical";

  const normalizedHour = Math.round(
    ((angle + QUARTER_CIRCLE_DEG + FULL_CIRCLE_DEG) % FULL_CIRCLE_DEG) /
      DEGREES_PER_HOUR,
  );
  const hourType = normalizedHour === 0 ? CLOCK_HOURS : normalizedHour;

  const pointerType: SlidePointerType =
    event.pointerType === "touch" || event.pointerType === "pen"
      ? event.pointerType
      : "mouse";

  return {
    start,
    end,
    pointerType,
    dx,
    dy,
    length,
    duration,
    speed,
    angle,
    direction: {
      left: dx < 0,
      right: dx > 0,
      up: dy < 0,
      down: dy > 0,
      type,
      hourType,
    },
    speedType: speed >= FAST_SPEED_THRESHOLD ? "fast" : "slow",
    lengthType: length >= LONG_LENGTH_THRESHOLD ? "long" : "short",
  };
}
