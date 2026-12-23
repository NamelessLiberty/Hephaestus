"use client"

import * as React from "react"
import Link from "next/link"
import { IconLoader2 } from "../../icons"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { renderIconProp } from "../../lib/render-icon-prop"
import { useButtonGroup } from "../button-group/button-group-context"
import type { ButtonEffect, ButtonSize, ButtonVariant } from "../button-group/button-group-context"

const BUTTON_ICON_SIZE = 16

/**
 * Class-variance-authority definition for {@link Button} variants, sizes, and effects.
 */
export const buttonVariants = cva(
  [
    "group/button pressable morph-pill touch-target relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--radius-md) border border-transparent",
    "bg-clip-padding font-semibold tracking-[0.005em] whitespace-nowrap select-none transition-[background-color,box-shadow,color,border-radius,transform] duration-200 ease-(--ease-expressive) motion-reduce:transition-none",
    "focus-visible:outline-none focus-visible:shadow-(--focus-ring)",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-[color-mix(in_srgb,var(--destructive)_25%,transparent)]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-(--btn-bg) bg-(image:--btn-sheen) text-primary-foreground shadow-(--shadow-sm) [--btn-bg:var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_90%,var(--foreground)_10%)] data-[active=true]:bg-[color-mix(in_srgb,var(--primary)_82%,var(--foreground)_18%)]",
        secondary:
          "bg-(--btn-bg) bg-(image:--btn-sheen) text-secondary-foreground shadow-(--shadow-sm) [--btn-bg:var(--secondary)] hover:bg-[color-mix(in_srgb,var(--secondary)_90%,var(--foreground)_10%)] data-[active=true]:bg-[color-mix(in_srgb,var(--secondary)_82%,var(--foreground)_18%)]",
        outline:
          "border-border-strong bg-(--btn-bg) text-foreground [--btn-bg:color-mix(in_srgb,var(--foreground)_3.5%,transparent)] hover:border-primary/50 hover:bg-primary-container hover:text-foreground data-[active=true]:bg-primary-container",
        dim: "bg-(--btn-bg) text-primary-container-foreground [--btn-bg:var(--primary-container)] hover:bg-[color-mix(in_srgb,var(--primary)_24%,var(--surface))] data-[active=true]:bg-[color-mix(in_srgb,var(--primary)_28%,var(--surface))]",
        ghost: "bg-(--btn-bg) text-foreground [--btn-bg:transparent] hover:bg-(--surface-well-hover) data-[active=true]:bg-accent data-[active=true]:text-accent-foreground",
        link: "rounded-(--radius-xs) bg-(--btn-bg) text-primary underline decoration-primary/40 underline-offset-4 [--btn-bg:transparent] hover:decoration-primary",
        icon: "rounded-(--radius-md) bg-(--btn-bg) text-foreground [--btn-bg:transparent] hover:bg-(--surface-well-hover) data-[active=true]:bg-accent data-[active=true]:text-accent-foreground",
        destructive:
          "bg-(--btn-bg) text-destructive [--btn-bg:color-mix(in_srgb,var(--destructive)_16%,transparent)] hover:bg-[color-mix(in_srgb,var(--destructive)_26%,transparent)] focus-visible:ring-destructive data-[active=true]:bg-[color-mix(in_srgb,var(--destructive)_32%,transparent)]",
      },
      size: {
        xs: "h-6 gap-1 px-2.5 text-xs has-[[data-icon=inline-start]]:ps-1 has-[[data-icon=inline-end]]:pe-1 [&_svg:not([class*='size-'])]:size-3",
        s: "h-7 gap-1.5 px-3 text-xs has-[[data-icon=inline-start]]:ps-1.5 has-[[data-icon=inline-end]]:pe-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        m: "h-8 gap-1.5 px-3.5 text-sm has-[[data-icon=inline-start]]:ps-2 has-[[data-icon=inline-end]]:pe-2 [&_svg:not([class*='size-'])]:size-4",
        l: "h-10 gap-2 px-4 text-sm has-[[data-icon=inline-start]]:ps-2.5 has-[[data-icon=inline-end]]:pe-2.5 [&_svg:not([class*='size-'])]:size-4",
        xl: "h-12 gap-2.5 px-5 text-base has-[[data-icon=inline-start]]:ps-3 has-[[data-icon=inline-end]]:pe-3 [&_svg:not([class*='size-'])]:size-5",
      },
      effect: {
        none: "",
        frost: "frost hover:bg-accent!",
        shimmer: "",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    compoundVariants: [
      { iconOnly: true, size: "xs", className: "size-6" },
      { iconOnly: true, size: "s", className: "size-7" },
      { iconOnly: true, size: "m", className: "size-8" },
      { iconOnly: true, size: "l", className: "size-10" },
      { iconOnly: true, size: "xl", className: "size-12" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "m",
      effect: "none",
      iconOnly: false,
      fullWidth: false,
    },
  }
)

/**
 * Shared props supported by {@link Button} regardless of whether it renders a `<button>` or `<a>`.
 */
export interface ButtonBaseProps extends VariantProps<typeof buttonVariants> {
  /** Visual style variant. Defaults to `"primary"` (or inherited {@link ButtonGroup} value). */
  variant?: ButtonVariant
  /** Control size. Defaults to `"m"` (or inherited {@link ButtonGroup} value). */
  size?: ButtonSize
  /** Surface or animation effect. Defaults to `"none"` (or inherited {@link ButtonGroup} value). */
  effect?: ButtonEffect
  /** Forces square icon-only dimensions. Automatically enabled when `variant="icon"`. */
  iconOnly?: boolean
  /** Stretches the button to 100% of its container width. */
  fullWidth?: boolean
  /** Displays a loading spinner, marks `aria-busy`, and disables interaction. */
  loading?: boolean
  /** Optional label shown instead of `children` while `loading` is `true` (ignored when `iconOnly`). */
  loadingText?: React.ReactNode
  /** Icon rendered before the button label. Replaced by the spinner while `loading` is `true`. */
  startIcon?: React.ReactNode
  /** Icon rendered after the button label. */
  endIcon?: React.ReactNode
  /** Marks the button as pressed/active via `aria-pressed` and `data-active`. */
  active?: boolean
  /** Disables interaction on both `<button>` and `<a>` variants. */
  disabled?: boolean
  /** Additional CSS classes merged via `cn`. */
  className?: string
  /** Button content. */
  children?: React.ReactNode
}

/**
 * Props for {@link Button} when rendered as a native `<button>` element.
 */
export type ButtonElementProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    /** Omit `href` to render a native `<button>`. */
    href?: undefined
    /** Ref forwarded to the underlying `<button>` element. */
    ref?: React.Ref<HTMLButtonElement>
  }

/**
 * Props for {@link Button} when rendered as a native `<a>` anchor element.
 */
export type ButtonAnchorProps = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    /** Destination URL; when provided, renders an `<a>` styled as a button. */
    href: string
    /** Ref forwarded to the underlying `<a>` element. */
    ref?: React.Ref<HTMLAnchorElement>
  }

/**
 * Union of button and anchor props accepted by {@link Button}.
 */
export type ButtonProps = ButtonElementProps | ButtonAnchorProps

function renderButtonContent({
  resolvedIconOnly,
  loading,
  loadingText,
  startIcon,
  endIcon,
  effect,
  children,
}: {
  resolvedIconOnly: boolean
  loading: boolean
  loadingText?: React.ReactNode
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  effect: ButtonEffect
  children?: React.ReactNode
}) {
  const resolvedStartIcon = renderIconProp(startIcon, BUTTON_ICON_SIZE)
  const resolvedEndIcon = renderIconProp(endIcon, BUTTON_ICON_SIZE)

  if (resolvedIconOnly) {
    return loading ? <IconLoader2 className="animate-spin" aria-hidden="true" /> : (children ?? resolvedStartIcon ?? resolvedEndIcon)
  }

  const label = loading && loadingText !== undefined ? loadingText : children

  return (
    <>
      {loading ? (
        <span data-icon="inline-start" className="inline-flex shrink-0">
          <IconLoader2 className="animate-spin" aria-hidden="true" />
        </span>
      ) : resolvedStartIcon ? (
        <span data-icon="inline-start" className="inline-flex shrink-0">
          {resolvedStartIcon}
        </span>
      ) : null}
      {effect === "shimmer" ? <span className="shimmer-text">{label}</span> : label}
      {resolvedEndIcon ? (
        <span data-icon="inline-end" className="inline-flex shrink-0">
          {resolvedEndIcon}
        </span>
      ) : null}
    </>
  )
}

/**
 * Versatile button component supporting 8 visual variants, 5 sizes, 5 radius tokens,
 * surface/animation effects (`frost`, `shimmer`), loading state, icon slots,
 * and automatic `<a>` rendering when `href` is supplied.
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="m" effect="shimmer">
 *   Save changes
 * </Button>
 * ```
 */
export function Button(props: ButtonProps) {
  const group = useButtonGroup()

  const {
    className,
    variant = group?.variant ?? "primary",
    size = group?.size ?? "m",
    effect = group?.effect ?? "none",
    iconOnly,
    fullWidth = false,
    loading = false,
    loadingText,
    startIcon,
    endIcon,
    active,
    disabled = group?.disabled ?? false,
    children,
    ...rest
  } = props

  const resolvedIconOnly = iconOnly ?? variant === "icon"
  const isDisabled = Boolean(disabled || loading)
  const classes = cn(
    buttonVariants({
      variant,
      size,
      effect,
      iconOnly: resolvedIconOnly,
      fullWidth,
    }),
    className
  )
  const content = renderButtonContent({
    resolvedIconOnly,
    loading,
    loadingText,
    startIcon,
    endIcon,
    effect,
    children,
  })

  if ("href" in rest && rest.href !== undefined) {
    const { href, onClick, tabIndex, ref, ...anchorProps } = rest as ButtonAnchorProps
    return (
      <Link
        ref={ref}
        href={href}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        data-effect={effect}
        data-active={active || undefined}
        aria-pressed={active}
        aria-busy={loading || undefined}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : tabIndex}
        className={classes}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault()
            return
          }
          onClick?.(event)
        }}
        {...anchorProps}
      >
        {content}
      </Link>
    )
  }

  const { type = "button", ref, ...buttonProps } = rest as ButtonElementProps
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-effect={effect}
      data-active={active || undefined}
      aria-pressed={active}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  )
}
