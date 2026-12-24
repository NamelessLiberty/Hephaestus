"use client"

import * as React from "react"

import {
  LOCALE_GROUPS,
  getLocaleGroup,
  normalizeLocaleCode,
} from "../../lib/i18n-defaults"
import type { SupportedLocale } from "../../lib/i18n-defaults"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Flag } from "../flag/flag"
import { NativeSelect, NativeSelectOption } from "../native-select/native-select"

export interface LanguageSelectorProps {
  /** Active locale code (defaults to current `LanguageProvider` locale). */
  value?: string
  /** Called when the user selects a new language or dialect/variant. */
  onValueChange?: (locale: SupportedLocale) => void
  /** Select control size. */
  size?: "sm" | "default"
  /** Optional container className. */
  className?: string
}

/**
 * Cascading Language -> Variant/Dialect selector using Hephaestus semantic tokens.
 * The secondary dialect/region dropdown is shown only when the selected language
 * group contains more than one variant (e.g. English, Chinese, Arabic).
 */
export function LanguageSelector({
  value,
  onValueChange,
  size = "sm",
  className,
}: LanguageSelectorProps) {
  const { t, locale } = useHephaestusI18n()
  const activeLocale = normalizeLocaleCode(value ?? locale)
  const activeGroup = getLocaleGroup(activeLocale)
  const hasVariants = activeGroup.variants.length > 1
  const activeVariant =
    activeGroup.variants.find((v) => v.code === activeLocale)?.code ?? activeGroup.defaultLocale

  const languageLabel = t("languageSelector.language")
  const variantLabel = t("languageSelector.variant")

  const handleGroupChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextGroup = LOCALE_GROUPS.find((g) => g.id === e.target.value)
    if (nextGroup) {
      onValueChange?.(nextGroup.defaultLocale)
    }
  }

  const handleVariantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onValueChange?.(e.target.value as SupportedLocale)
  }

  const activeVariantObj =
    activeGroup.variants.find((v) => v.code === activeLocale) ?? activeGroup.variants[0]
  const activeFlagCode = activeVariantObj?.flagCode ?? activeGroup.flagCode

  return (
    <div
      data-slot="language-selector"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      <Flag code={activeFlagCode} type="rectangle" size="s" decorative />
      <NativeSelect
        size={size}
        aria-label={languageLabel}
        data-slot="language-selector-language"
        data-testid="language-select"
        className="max-w-44"
        value={activeGroup.id}
        onChange={handleGroupChange}
      >
        {LOCALE_GROUPS.map((group) => (
          <NativeSelectOption key={group.id} value={group.id}>
            {group.nativeLabel}
          </NativeSelectOption>
        ))}
      </NativeSelect>

      {hasVariants ? (
        <NativeSelect
          size={size}
          aria-label={variantLabel}
          data-slot="language-selector-variant"
          data-testid="variant-select"
          className="max-w-48"
          value={activeVariant}
          onChange={handleVariantChange}
        >
          {activeGroup.variants.map((variant) => (
            <NativeSelectOption key={variant.code} value={variant.code}>
              {variant.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      ) : null}
    </div>
  )
}
