"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

/**
 * Props accepted by {@link Pagination}.
 */
export type PaginationProps = React.ComponentPropsWithoutRef<"nav">

/**
 * Semantic navigation landmark wrapping {@link PaginationContent}.
 */
export function Pagination({ className, ...props }: PaginationProps) {
  const { t } = useHephaestusI18n()
  return <nav role="navigation" aria-label={t("pagination.label")} data-slot="pagination" className={cn("mx-auto flex w-full justify-center", className)} {...props} />
}
