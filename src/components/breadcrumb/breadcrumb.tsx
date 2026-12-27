"use client"

import * as React from "react"

import { IconChevronRight, IconDots } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

export type BreadcrumbProps = React.ComponentPropsWithoutRef<"nav">

export function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  const { t } = useHephaestusI18n()
  return <nav aria-label={props["aria-label"] ?? t("breadcrumb.label")} data-slot="breadcrumb" className={className} {...props} />
}

export type BreadcrumbListProps = React.ComponentPropsWithoutRef<"ol">

export function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return <ol data-slot="breadcrumb-list" className={cn("gap-1.5 text-sm sm:gap-2 flex flex-wrap items-center break-words text-muted-foreground", className)} {...props} />
}

export type BreadcrumbItemProps = React.ComponentPropsWithoutRef<"li">

export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <li data-slot="breadcrumb-item" className={cn("gap-1.5 inline-flex items-center", className)} {...props} />
}

export type BreadcrumbLinkProps = React.ComponentPropsWithoutRef<"a">

export function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return <a data-slot="breadcrumb-link" className={cn("rounded-(--radius-xs) transition-colors hover:text-foreground focus-visible:shadow-(--focus-ring) focus-visible:outline-none", className)} {...props} />
}

export type BreadcrumbPageProps = React.ComponentPropsWithoutRef<"span">

export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return <span data-slot="breadcrumb-page" aria-current="page" className={cn("font-semibold text-foreground", className)} {...props} />
}

export type BreadcrumbSeparatorProps = React.ComponentPropsWithoutRef<"li">

export function BreadcrumbSeparator({ children, className, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className={cn("[&>svg]:size-3.5", className)} {...props}>
      {children ?? <IconChevronRight className="rtl-flip" />}
    </li>
  )
}

export type BreadcrumbEllipsisProps = React.ComponentPropsWithoutRef<"span">

export function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  const { t } = useHephaestusI18n()
  return (
    <span data-slot="breadcrumb-ellipsis" role="presentation" className={cn("size-6 [&>svg]:size-4 flex items-center justify-center", className)} {...props}>
      <IconDots aria-hidden="true" />
      <span className="sr-only">{t("breadcrumb.morePages")}</span>
    </span>
  )
}
