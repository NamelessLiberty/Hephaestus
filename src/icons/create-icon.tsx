"use client"

import * as React from "react"

import { cn } from "../lib/utils"

const DEFAULT_ICON_SIZE = 24
const DEFAULT_ICON_STROKE_WIDTH = 1.75

/**
 * Props accepted by all Hephaestus custom icon components.
 * Designed as a drop-in compatible API with `@tabler/icons-react` while
 * rendering Hephaestus's forged geometric duotone SVG style.
 */
export interface HephaestusIconProps extends Omit<React.SVGProps<SVGSVGElement>, "stroke"> {
  /** Icon width and height in pixels (or CSS length). Defaults to `24`. */
  size?: number | string
  /** Stroke width of the icon paths. Defaults to `1.75`. */
  strokeWidth?: number | string
  /** Tabler-compatible alias for `strokeWidth`. */
  stroke?: number | string
  /** Stroke color. Defaults to `"currentColor"`. */
  color?: string
  /** Accessible title; when omitted the icon is marked `aria-hidden="true"`. */
  title?: string
  /** Ref forwarded to the underlying `<svg>` element. */
  ref?: React.Ref<SVGSVGElement>
}

export type HephaestusIcon = React.ComponentType<HephaestusIconProps>

/**
 * Creates a Hephaestus custom icon component with sharp mitered geometry,
 * `1.75` default stroke weight, and optional duotone accent fills.
 */
export function createHephaestusIcon(displayName: string, renderPaths: () => React.ReactNode): HephaestusIcon {
  function IconComponent({ size = DEFAULT_ICON_SIZE, strokeWidth, stroke, color = "currentColor", className, title, children, ref, ...props }: HephaestusIconProps) {
    const resolvedStrokeWidth = strokeWidth ?? stroke ?? DEFAULT_ICON_STROKE_WIDTH
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={resolvedStrokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        data-slot="hephaestus-icon"
        data-icon={displayName}
        className={cn("hephaestus-icon shrink-0", className)}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {renderPaths()}
        {children}
      </svg>
    )
  }

  IconComponent.displayName = displayName
  return IconComponent
}
