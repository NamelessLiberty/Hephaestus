"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const DEFAULT_MIN = 0;
const DEFAULT_MAX = 100;
const DEFAULT_STEP = 1;
const DEFAULT_VALUE = 0;
const PERCENT_FACTOR = 100;
const PAGE_STEP_MULTIPLIER = 10;

/**
 * Supported sizes for {@link Slider}.
 */
export type SliderSize = "s" | "m" | "l";

/**
 * Supported color variants for {@link Slider}.
 */
export type SliderVariant = "primary" | "secondary" | "dim";

/**
 * Supported orientations for {@link Slider}.
 */
export type SliderOrientation = "horizontal" | "vertical";

/**
 * Class-variance-authority definition for {@link Slider} track and range styling.
 */
export const sliderTrackVariants = cva(
  "relative grow overflow-hidden rounded-full bg-(--accent) select-none",
  {
    variants: {
      orientation: {
        horizontal: "w-full",
        vertical: "h-full",
      },
      size: {
        s: "",
        m: "",
        l: "",
      },
    },
    compoundVariants: [
      { orientation: "horizontal", size: "s", className: "h-1" },
      { orientation: "horizontal", size: "m", className: "h-1.5" },
      { orientation: "horizontal", size: "l", className: "h-2" },
      { orientation: "vertical", size: "s", className: "w-1" },
      { orientation: "vertical", size: "m", className: "w-1.5" },
      { orientation: "vertical", size: "l", className: "w-2" },
    ],
    defaultVariants: {
      orientation: "horizontal",
      size: "m",
    },
  },
);

/**
 * Class-variance-authority definition for {@link Slider} filled range bar.
 */
export const sliderRangeVariants = cva("absolute rounded-full select-none", {
  variants: {
    variant: {
      primary: "bg-(--color-primary-vibrant)",
      secondary: "bg-(--color-secondary-vibrant)",
      dim: "bg-(--color-dim-vibrant)",
    },
    orientation: {
      horizontal: "h-full",
      vertical: "w-full",
    },
  },
  defaultVariants: {
    variant: "primary",
    orientation: "horizontal",
  },
});

/**
 * Class-variance-authority definition for {@link Slider} thumb handle.
 */
export const sliderThumbVariants = cva(
  [
    "absolute block shrink-0 cursor-grab rounded-full bg-white shadow-(--shadow-sm) ring-1 ring-black/15",
    "transition-[transform,box-shadow] duration-150 select-none active:cursor-grabbing",
    "hover:scale-110 focus-visible:outline-none focus-visible:shadow-(--focus-ring)",
    "disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      size: {
        s: "size-3.5",
        m: "size-4",
        l: "size-5",
      },
      orientation: {
        horizontal: "top-1/2 -translate-x-1/2 -translate-y-1/2",
        vertical: "start-1/2 -translate-x-1/2 translate-y-1/2",
      },
    },
    defaultVariants: {
      size: "m",
      orientation: "horizontal",
    },
  },
);

function clampValue(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function snapToStep(
  value: number,
  min: number,
  max: number,
  step: number,
): number {
  const safeStep = step > 0 ? step : DEFAULT_STEP;
  const steps = Math.round((value - min) / safeStep);
  const snapped = min + steps * safeStep;
  const decimals = String(safeStep).split(".")[1]?.length ?? 0;
  return clampValue(Number(snapped.toFixed(decimals)), min, max);
}

function normalizeValues(
  raw: number | number[] | undefined,
  min: number,
  max: number,
): number[] {
  if (raw === undefined) {
    return [clampValue(DEFAULT_VALUE, min, max)];
  }
  const list = Array.isArray(raw) ? raw : [raw];
  if (list.length === 0) {
    return [clampValue(DEFAULT_VALUE, min, max)];
  }
  return list.map((v) => clampValue(v, min, max));
}

function getRatioFromPointer(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  orientation: SliderOrientation,
  isRtl: boolean,
): number {
  if (orientation === "vertical") {
    const raw = rect.height > 0 ? (rect.bottom - clientY) / rect.height : 0;
    return clampValue(raw, 0, 1);
  }
  const raw = rect.width > 0 ? (clientX - rect.left) / rect.width : 0;
  const ratio = isRtl ? 1 - raw : raw;
  return clampValue(ratio, 0, 1);
}

function findClosestThumbIndex(values: number[], target: number): number {
  let closestIdx = 0;
  let smallestDist = Math.abs((values[0] ?? 0) - target);
  for (let i = 1; i < values.length; i++) {
    const dist = Math.abs((values[i] ?? 0) - target);
    if (dist < smallestDist) {
      smallestDist = dist;
      closestIdx = i;
    }
  }
  return closestIdx;
}

function getNextSliderKeyValue(
  key: string,
  current: number,
  min: number,
  max: number,
  step: number,
): number | null {
  const pageStep = step * PAGE_STEP_MULTIPLIER;
  if (key === "ArrowRight" || key === "ArrowUp") return current + step;
  if (key === "ArrowLeft" || key === "ArrowDown") return current - step;
  if (key === "PageUp") return current + pageStep;
  if (key === "PageDown") return current - pageStep;
  if (key === "Home") return min;
  if (key === "End") return max;
  return null;
}

function attachWindowDrag(
  onMovePointer: (clientX: number, clientY: number) => void,
  onUpPointer: (clientX: number, clientY: number) => void,
) {
  const onMove = (ev: PointerEvent) => onMovePointer(ev.clientX, ev.clientY);
  const onUp = (ev: PointerEvent) => {
    onUpPointer(ev.clientX, ev.clientY);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
}

/**
 * Props accepted by {@link Slider}.
 */
export interface SliderProps
  extends
    Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange">,
    VariantProps<typeof sliderRangeVariants> {
  /** Controlled slider value(s). Pass a single number or an array for range sliders. */
  value?: number | number[];
  /** Initial uncontrolled slider value(s). */
  defaultValue?: number | number[];
  /** Callback fired continuously as the value changes. */
  onValueChange?: (value: number[]) => void;
  /** Callback fired when the user finishes dragging or releases a key. */
  onValueCommit?: (value: number[]) => void;
  /** Minimum allowed value. Defaults to `0`. */
  min?: number;
  /** Maximum allowed value. Defaults to `100`. */
  max?: number;
  /** Step increment. Defaults to `1`. */
  step?: number;
  /** Track orientation. Defaults to `"horizontal"`. */
  orientation?: SliderOrientation;
  /** Track and thumb size. Defaults to `"m"`. */
  size?: SliderSize;
  /** Color variant of the active range fill. Defaults to `"primary"`. */
  variant?: SliderVariant;
  /** Disables user interaction. */
  disabled?: boolean;
  /** Accessible label for single-thumb sliders. */
  "aria-label"?: string;
  /** Optional form field name. When set, hidden inputs are rendered for form submission. */
  name?: string;
}

interface SliderControllerArgs {
  value: number | number[] | undefined;
  defaultValue: number | number[] | undefined;
  min: number;
  max: number;
  step: number;
  orientation: SliderOrientation;
  disabled: boolean;
  onValueChange?: (value: number[]) => void;
  onValueCommit?: (value: number[]) => void;
}

function useSliderController({
  value,
  defaultValue,
  min,
  max,
  step,
  orientation,
  disabled,
  onValueChange,
  onValueCommit,
}: SliderControllerArgs) {
  const isControlled = value !== undefined;
  const [internalValues, setInternalValues] = React.useState<number[]>(() =>
    normalizeValues(defaultValue, min, max),
  );
  const currentValues = React.useMemo(
    () => (isControlled ? normalizeValues(value, min, max) : internalValues),
    [isControlled, value, internalValues, min, max],
  );
  const trackRef = React.useRef<HTMLDivElement>(null);
  const activeIndexRef = React.useRef<number | null>(null);
  const latestValuesRef = React.useRef<number[]>(currentValues);
  latestValuesRef.current = currentValues;

  const commitValues = React.useCallback(
    (next: number[], commit: boolean, changed: boolean) => {
      if (changed) {
        if (!isControlled) setInternalValues(next);
        onValueChange?.(next);
      }
      if (commit) onValueCommit?.(next);
    },
    [isControlled, onValueChange, onValueCommit],
  );

  const updateThumbAt = React.useCallback(
    (index: number, nextRaw: number, commit: boolean) => {
      const next = [...latestValuesRef.current];
      next[index] = snapToStep(nextRaw, min, max, step);
      if (next.length > 1) next.sort((a, b) => a - b);
      const changed = next.some((v, i) => v !== latestValuesRef.current[i]);
      commitValues(next, commit, changed);
    },
    [min, max, step, commitValues],
  );

  const updateFromPointer = React.useCallback(
    (clientX: number, clientY: number, commit: boolean) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const isRtl = getComputedStyle(track).direction === "rtl";
      const ratio = getRatioFromPointer(
        clientX,
        clientY,
        rect,
        orientation,
        isRtl,
      );
      const target = min + ratio * (max - min);
      const idx =
        activeIndexRef.current ??
        findClosestThumbIndex(latestValuesRef.current, target);
      activeIndexRef.current = idx;
      updateThumbAt(idx, target, commit);
    },
    [orientation, min, max, updateThumbAt],
  );

  const startDrag = (
    index: number | null,
    clientX: number,
    clientY: number,
  ) => {
    if (disabled) return;
    activeIndexRef.current = index;
    if (index === null) updateFromPointer(clientX, clientY, false);
    attachWindowDrag(
      (x, y) => updateFromPointer(x, y, false),
      (x, y) => {
        updateFromPointer(x, y, true);
        activeIndexRef.current = null;
      },
    );
  };

  const handleThumbKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    if (disabled) return;
    const next = getNextSliderKeyValue(
      e.key,
      currentValues[index] ?? min,
      min,
      max,
      step,
    );
    if (next !== null) {
      e.preventDefault();
      updateThumbAt(index, next, true);
    }
  };

  return { currentValues, trackRef, startDrag, handleThumbKeyDown };
}

function computeRangeMetrics(values: number[], min: number, max: number) {
  const span = max - min || 1;
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const startPercent =
    values.length > 1 ? ((minVal - min) / span) * PERCENT_FACTOR : 0;
  const rangeSizePercent = Math.max(
    0,
    ((maxVal - min) / span) * PERCENT_FACTOR - startPercent,
  );
  return { span, startPercent, rangeSizePercent };
}

/**
 * Interactive range or single-value slider built with native pointer and keyboard events.
 * Supports horizontal/vertical orientations, RTL layouts, and multi-thumb ranges.
 */
export function Slider({
  className,
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = DEFAULT_MIN,
  max = DEFAULT_MAX,
  step = DEFAULT_STEP,
  orientation = "horizontal",
  size = "m",
  variant = "primary",
  disabled = false,
  name,
  "aria-label": ariaLabel,
  ...props
}: SliderProps) {
  const { currentValues, trackRef, startDrag, handleThumbKeyDown } =
    useSliderController({
      value,
      defaultValue,
      min,
      max,
      step,
      orientation,
      disabled,
      onValueChange,
      onValueCommit,
    });

  const { span, startPercent, rangeSizePercent } = computeRangeMetrics(
    currentValues,
    min,
    max,
  );

  return (
    <div
      data-slot="slider"
      data-orientation={orientation}
      data-disabled={disabled ? "true" : undefined}
      onPointerDown={(e) => {
        e.preventDefault();
        startDrag(null, e.clientX, e.clientY);
      }}
      className={cn(
        "group/slider relative flex touch-none items-center select-none",
        orientation === "horizontal"
          ? "py-2 w-full"
          : "min-h-40 px-2 h-full w-auto flex-col",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      {...props}
    >
      <div
        ref={trackRef}
        data-slot="slider-track"
        className={cn(sliderTrackVariants({ orientation, size }))}
      >
        <div
          data-slot="slider-range"
          className={cn(sliderRangeVariants({ orientation, variant }))}
          style={
            orientation === "horizontal"
              ? {
                  insetInlineStart: `${startPercent}%`,
                  width: `${rangeSizePercent}%`,
                }
              : { bottom: `${startPercent}%`, height: `${rangeSizePercent}%` }
          }
        />
      </div>
      {currentValues.map((val, index) => {
        const pct = ((val - min) / span) * PERCENT_FACTOR;
        return (
          <div
            key={index}
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={ariaLabel}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={val}
            aria-orientation={orientation}
            aria-disabled={disabled || undefined}
            data-slot="slider-thumb"
            onKeyDown={(e) => handleThumbKeyDown(index, e)}
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              startDrag(index, e.clientX, e.clientY);
            }}
            className={cn(sliderThumbVariants({ orientation, size }))}
            style={
              orientation === "horizontal"
                ? { insetInlineStart: `${pct}%` }
                : { bottom: `${pct}%` }
            }
          />
        );
      })}
      {name?.length
        ? currentValues.map((val, i) => (
            <input key={i} type="hidden" name={name} value={val} />
          ))
        : null}
    </div>
  );
}
