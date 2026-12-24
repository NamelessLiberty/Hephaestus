"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import {
  getIrisDefaultLabel,
  getLoadedIrisData,
  isSupportedIrisCode,
  loadIrisData,
  normalizeIrisCode,
} from "./iris-registry"
import type { IrisData } from "./iris-registry"

/**
 * Supported size presets for {@link Iris}.
 */
export type IrisSize = "xs" | "s" | "m" | "l" | "xl" | "full"

const irisVariants = cva(
  "inline-block shrink-0 align-middle text-foreground select-none transition-opacity duration-200 motion-reduce:transition-none",
  {
    variants: {
      size: {
        xs: "h-12 w-auto aspect-[3/4]",
        s: "h-24 w-auto aspect-[3/4]",
        m: "h-40 w-auto aspect-[3/4]",
        l: "h-64 w-auto aspect-[3/4]",
        xl: "h-96 w-auto aspect-[3/4]",
        full: "h-full w-full",
      },
    },
    defaultVariants: {
      size: "l",
    },
  }
)

/**
 * Scopes internal SVG `id` / `url(#...)` / `href="#..."` references per rendered
 * instance so duplicate illustrations on the same page never collide.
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
 * Props accepted by {@link Iris}.
 */
export interface IrisProps
  extends Omit<React.ComponentPropsWithoutRef<"svg">, "children">,
    VariantProps<typeof irisVariants> {
  /** Illustration file name code (e.g. `"welcome"`, `"cover-eyes"`, `"peek"`, `"celebrate"`, `"error"`). `.svg` extension, spaces, underscores, and casing are normalized automatically. */
  code: string
  /** Size preset. Defaults to `"l"`. Use `"full"` to fit a sized parent container. */
  size?: IrisSize
  /** Optional accessible label override. */
  label?: string
  /** When `true`, marks the illustration decorative (`aria-hidden="true"`). Defaults to `false`. */
  decorative?: boolean
}

/**
 * Lazy-loaded, theme-aware inline SVG illustration component for Iris character assets.
 * Source SVGs live in `assets/iris/<code>.svg` and compile into `iris/<code>.json` via
 * `bun scripts/generate-iris.ts`.
 */
export function Iris({
  code,
  size = "l",
  label,
  decorative = false,
  preserveAspectRatio = "xMidYMid meet",
  className,
  ...props
}: IrisProps) {
  const rawId = React.useId()
  const idPrefix = React.useMemo(() => `hi${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [rawId])
  const normalized = normalizeIrisCode(code)
  const supported = isSupportedIrisCode(normalized)

  const [data, setData] = React.useState<IrisData | null>(() =>
    supported ? getLoadedIrisData(normalized) : null
  )

  React.useEffect(() => {
    if (!supported) {
      setData(null)
      return
    }
    const cached = getLoadedIrisData(normalized)
    if (cached) {
      setData(cached)
      return
    }
    let cancelled = false
    void loadIrisData(normalized).then((loaded) => {
      if (!cancelled) setData(loaded)
    })
    return () => {
      cancelled = true
    }
  }, [normalized, supported])

  const accessibleName = decorative ? undefined : (label ?? getIrisDefaultLabel(normalized))
  const scopedMarkup = React.useMemo(
    () => (data ? scopeSvgIds(data.body, idPrefix) : ""),
    [data, idPrefix]
  )

  if (!supported) {
    return (
      <svg
        role={decorative ? undefined : "img"}
        aria-label={accessibleName}
        aria-hidden={decorative ? true : undefined}
        viewBox="0 0 600 800"
        preserveAspectRatio={preserveAspectRatio}
        data-slot="iris"
        data-code={normalized}
        data-missing="true"
        className={cn(irisVariants({ size }), "text-muted-foreground", className)}
        {...props}
      >
        <rect
          x="90"
          y="80"
          width="420"
          height="640"
          rx="32"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray="18 14"
        />
        <text
          x="300"
          y="400"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="currentColor"
          className="font-mono font-medium text-[36px]"
        >
          {normalized || "iris"}
        </text>
      </svg>
    )
  }

  return (
    <svg
      role={decorative ? undefined : "img"}
      aria-label={accessibleName}
      aria-hidden={decorative ? true : undefined}
      viewBox={data?.viewBox ?? "0 0 600 800"}
      preserveAspectRatio={preserveAspectRatio}
      data-slot="iris"
      data-code={normalized}
      data-loaded={data ? "true" : "false"}
      className={cn(
        irisVariants({ size }),
        !data && "opacity-0",
        className
      )}
      dangerouslySetInnerHTML={data ? { __html: scopedMarkup } : undefined}
      {...props}
    />
  )
}
