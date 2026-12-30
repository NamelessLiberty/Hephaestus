"use client"

import * as React from "react"
import { IconDots } from "../../icons"

import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

/**
 * Props accepted by {@link PaginationEllipsis}.
 */
export type PaginationEllipsisProps = React.ComponentPropsWithoutRef<"span">

/**
 * Ellipsis indicator representing omitted page numbers in {@link PaginationContent}.
 */
export function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps) {
  const { t } = useHephaestusI18n()
  return (
    <span aria-hidden="true" data-slot="pagination-ellipsis" className={cn("size-8 [&_svg:not([class*='size-'])]:size-4 flex items-center justify-center text-grey", className)} {...props}>
      <IconDots />
      <span className="sr-only">{t("pagination.morePages")}</span>
    </span>
  )
}
