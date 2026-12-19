"use client";

import * as React from "react";
import { cn } from "../../lib/utils";
import type { ProgressSize, ProgressVariant } from "./progress-context";

const SIZE_MAP: Record<
  ProgressSize,
  { px: number; stroke: number; text: string }
> = {
  s: { px: 36, stroke: 3, text: "text-[10px]" },
  m: { px: 44, stroke: 3.5, text: "text-[11px]" },
  l: { px: 56, stroke: 4, text: "text-xs" },
};

const VARIANT_STROKE: Record<ProgressVariant, string> = {
  primary: "stroke-(--color-primary-vibrant)",
  secondary: "stroke-(--color-secondary-vibrant)",
  positive: "stroke-(--color-positive-vibrant)",
  warning: "stroke-(--color-warning-vibrant)",
  negative: "stroke-(--color-negative-vibrant)",
  dim: "stroke-(--color-dim-vibrant)",
};

/**
 * Props accepted by {@link ProgressRing}.
 */
export interface ProgressRingProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Current value between `minValue` and `maxValue`. */
  value: number;
  /** Minimum value. Defaults to `0`. */
  minValue?: number;
  /** Maximum value. Defaults to `100`. */
  maxValue?: number;
  /** Ring diameter preset. Defaults to `"m"`. */
  size?: ProgressSize;
  /** Indicator color variant. Defaults to `"primary"`. */
  variant?: ProgressVariant;
  /** Optional centered label inside the ring. */
  label?: React.ReactNode;
}

/**
 * Circular SVG progress indicator sharing {@link Progress} size and variant tokens.
 */
export function ProgressRing({
  value,
  minValue = 0,
  maxValue = 100,
  size = "m",
  variant = "primary",
  label,
  className,
  ...props
}: ProgressRingProps) {
  const { px, stroke, text } = SIZE_MAP[size];
  const radius = (px - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const span = maxValue - minValue || 1;
  const pct = Math.min(1, Math.max(0, (value - minValue) / span));
  const dashOffset = circumference - pct * circumference;

  return (
    <div
      role="progressbar"
      aria-valuemin={minValue}
      aria-valuemax={maxValue}
      aria-valuenow={value}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className,
      )}
      style={{ width: px, height: px }}
      {...props}
    >
      <svg
        width={px}
        height={px}
        viewBox={`0 0 ${px} ${px}`}
        className="-rotate-90"
      >
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          className="stroke-(--accent)"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          className={cn(
            VARIANT_STROKE[variant],
            "transition-all duration-300 ease-linear",
          )}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {label !== undefined && (
        <span
          className={cn(
            "font-bold absolute font-mono text-(--foreground) tabular-nums",
            text,
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
