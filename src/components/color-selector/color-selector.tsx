"use client"

import * as React from "react"
import { IconCheck } from "../../icons"
import { COLOR_REGISTRY } from "../../lib/color-registry"
import type { ColorRegistryEntry } from "../../lib/color-registry"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Tooltip } from "../tooltip/tooltip"
import { TooltipContent } from "../tooltip/tooltip-content"
import { TooltipTrigger } from "../tooltip/tooltip-trigger"
import { cn } from "../../lib/utils"

export interface ColorSelectorProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onChange"> {
  /** Currently selected color value (e.g. `"var(--indigo)"`, registry `id`, or hex). */
  value?: string
  /** Callback fired when a color is selected. */
  onValueChange?: (value: string) => void
  /** Palette entries to display. Defaults to {@link COLOR_REGISTRY}. */
  colors?: ColorRegistryEntry[]
  /** Whether to include a native custom color input. Defaults to `false`. */
  allowCustom?: boolean
}

/**
 * Palette swatch selector backed by {@link COLOR_REGISTRY}.
 */
export function ColorSelector({ value, onValueChange, colors = COLOR_REGISTRY, allowCustom = false, className, ...props }: ColorSelectorProps) {
  const { t } = useHephaestusI18n()
  const normalizedValue = value?.trim().toLowerCase() || ""

  return (
    <div data-slot="color-selector" role="radiogroup" aria-label={t("colorSelector.label")} className={cn("gap-1.5 flex flex-wrap items-center", className)} {...props}>
      {colors.map((color) => {
        const cssValue = `var(${color.token})`
        const isSelected = normalizedValue === cssValue.toLowerCase() || normalizedValue === color.id.toLowerCase() || normalizedValue === color.token.toLowerCase()

        return (
          <Tooltip key={color.id}>
            <TooltipTrigger>
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={color.name}
                onClick={() => onValueChange?.(cssValue)}
                className={cn(
                  "size-5 relative flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-110 focus-visible:shadow-(--focus-ring) focus-visible:outline-none",
                  isSelected ? "border-foreground ring-2 ring-primary/60" : "border-border"
                )}
                style={{ backgroundColor: cssValue }}
              >
                {isSelected && <IconCheck className="size-3 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />}
              </button>
            </TooltipTrigger>
            <TooltipContent>{color.name}</TooltipContent>
          </Tooltip>
        )
      })}

      {allowCustom && (
        <Tooltip>
          <TooltipTrigger>
            <label className="size-5 relative flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border bg-surface">
              <input
                type="color"
                value={value?.startsWith("#") ? value : "#6366f1"}
                onChange={(e) => onValueChange?.(e.target.value)}
                className="inset-0 absolute size-full cursor-pointer opacity-0"
                aria-label={t("colorSelector.customColor")}
              />
              <span className="size-2.5 from-red-500 via-green-500 to-blue-500 rounded-full bg-conic" />
            </label>
          </TooltipTrigger>
          <TooltipContent>{t("colorSelector.customColor")}</TooltipContent>
        </Tooltip>
      )}
    </div>
  )
}
