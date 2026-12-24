"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import {
  getFlagDisplayName,
  getLoadedFlagData,
  isSupportedFlagCode,
  loadFlagData,
  normalizeFlagCode,
} from "./flag-registry"
import type { FlagData } from "./flag-registry"

/**
 * Supported visual geometries for {@link Flag}.
 */
export type FlagType = "circle" | "rectangle" | "square"

/**
 * Supported size presets for {@link Flag}.
 */
export type FlagSize = "xs" | "s" | "m" | "l" | "xl"

const flagVariants = cva(
  "inline-block shrink-0 overflow-hidden bg-(--surface-well) align-middle ring-1 ring-inset ring-border select-none",
  {
    variants: {
      type: {
        rectangle: "aspect-[4/3] rounded-(--radius-xs)",
        square: "aspect-square rounded-(--radius-xs)",
        circle: "aspect-square rounded-full",
      },
      size: {
        xs: "h-3.5",
        s: "h-4.5",
        m: "h-6",
        l: "h-8",
        xl: "h-12",
      },
    },
    defaultVariants: {
      type: "rectangle",
      size: "m",
    },
  }
)

/**
 * Scopes internal SVG `id` / `url(#...)` / `href="#..."` references per rendered
 * instance so duplicate flags on the same page never collide.
 */
function scopeSvgIds(markup: string, prefix: string): string {
  const idRegex = /\bid="([^"]+)"/g
  const ids = new Set<string>()
  let match: RegExpExecArray | null = idRegex.exec(markup)
  while (match !== null) {
    if (match[1]) ids.add(match[1])
    match = idRegex.exec(markup)
  }
  if (ids.size === 0) return markup

  let scoped = markup
  for (const id of ids) {
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const nextId = `${prefix}-${id}`
    scoped = scoped
      .replace(new RegExp(`\\bid="${escaped}"`, "g"), `id="${nextId}"`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${nextId})`)
      .replace(new RegExp(`\\b(xlink:)?href="#${escaped}"`, "g"), `$1href="#${nextId}"`)
  }
  return scoped
}

/**
 * Props accepted by {@link Flag}.
 */
export interface FlagProps
  extends Omit<React.ComponentPropsWithoutRef<"svg">, "children" | "type">,
    VariantProps<typeof flagVariants> {
  /** ISO 3166-1 alpha-2 country code (or subdivision code such as `"gb-sct"`, `"eu"`, `"un"`). Case-insensitive. */
  code: string
  /** Flag geometry. Defaults to `"rectangle"`. */
  type?: FlagType
  /** Height size preset (width scales automatically via aspect ratio). Defaults to `"m"`. */
  size?: FlagSize
  /** Optional accessible label override. Defaults to localized country name from `Intl.DisplayNames`. */
  label?: string
  /** When `true`, marks the flag decorative (`aria-hidden="true"`). Defaults to `false`. */
  decorative?: boolean
}

/**
 * Crisp lazy-loaded inline SVG country flag component supporting 278 ISO flags
 * across `rectangle` (`4:3`), `square` (`1:1`), and `circle` (`1:1`) shapes.
 */
export function Flag({
  code,
  type = "rectangle",
  size = "m",
  label,
  decorative = false,
  className,
  ...props
}: FlagProps) {
  const { locale } = useHephaestusI18n()
  const rawId = React.useId()
  const idPrefix = React.useMemo(() => `hf${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [rawId])
  const normalized = normalizeFlagCode(code)
  const supported = isSupportedFlagCode(normalized)

  const [data, setData] = React.useState<FlagData | null>(() =>
    supported ? getLoadedFlagData(normalized) : null
  )

  React.useEffect(() => {
    if (!supported) {
      setData(null)
      return
    }
    const cached = getLoadedFlagData(normalized)
    if (cached) {
      setData(cached)
      return
    }
    let cancelled = false
    void loadFlagData(normalized).then((loaded) => {
      if (!cancelled) setData(loaded)
    })
    return () => {
      cancelled = true
    }
  }, [normalized, supported])

  const accessibleName = decorative ? undefined : (label ?? getFlagDisplayName(normalized, locale))
  const variant = type === "rectangle" ? data?.["4x3"] : data?.["1x1"]
  const fallbackViewBox = type === "rectangle" ? "0 0 640 480" : "0 0 512 512"

  const scopedMarkup = React.useMemo(
    () => (variant ? scopeSvgIds(variant.body, idPrefix) : ""),
    [variant, idPrefix]
  )

  if (!supported) {
    return (
      <svg
        role={decorative ? undefined : "img"}
        aria-label={accessibleName}
        aria-hidden={decorative ? true : undefined}
        viewBox={fallbackViewBox}
        data-slot="flag"
        data-code={normalized}
        data-type={type}
        data-missing="true"
        className={cn(flagVariants({ type, size }), className)}
        {...props}
      >
        <text
          x="50%"
          y="54%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="currentColor"
          className="font-mono font-semibold text-[180px] text-muted-foreground"
        >
          {normalized.slice(0, 2).toUpperCase()}
        </text>
      </svg>
    )
  }

  return (
    <svg
      role={decorative ? undefined : "img"}
      aria-label={accessibleName}
      aria-hidden={decorative ? true : undefined}
      viewBox={variant?.viewBox ?? fallbackViewBox}
      preserveAspectRatio="xMidYMid slice"
      data-slot="flag"
      data-code={normalized}
      data-type={type}
      data-loaded={variant ? "true" : "false"}
      className={cn(flagVariants({ type, size }), !variant && "animate-pulse motion-reduce:animate-none", className)}
      dangerouslySetInnerHTML={variant ? { __html: scopedMarkup } : undefined}
      {...props}
    />
  )
}
