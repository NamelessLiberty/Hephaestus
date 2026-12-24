"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { AvatarContext } from "./avatar-context"
import type { AvatarImageStatus, AvatarSize } from "./avatar-context"

/**
 * Class-variance-authority definition for {@link Avatar}.
 */
export const avatarVariants = cva("group/avatar relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-accent select-none", {
  variants: {
    size: {
      xs: "size-6 rounded-(--radius-xs) text-[10px]",
      s: "size-8 rounded-(--radius-sm) text-xs",
      m: "size-10 rounded-[10px] text-sm",
      l: "size-12 rounded-(--radius-md) text-base",
      xl: "size-16 rounded-(--radius-lg) text-lg",
    },
  },
  defaultVariants: {
    size: "m",
  },
})

/**
 * Props accepted by {@link Avatar}.
 */
export interface AvatarProps extends React.ComponentPropsWithoutRef<"div">, VariantProps<typeof avatarVariants> {
  /** Avatar dimensions. Defaults to `"m"`. */
  size?: AvatarSize
}

/**
 * Root container for user/entity avatars, coordinating {@link AvatarImage},
 * {@link AvatarFallback}, {@link AvatarBadge}, and {@link AvatarOverlay}.
 */
export function Avatar({ className, size = "m", children, ...props }: AvatarProps) {
  const [imageStatus, setImageStatus] = React.useState<AvatarImageStatus>("idle")

  const contextValue = React.useMemo(() => ({ size, imageStatus, setImageStatus }), [size, imageStatus])

  return (
    <AvatarContext.Provider value={contextValue}>
      <div
        data-slot="avatar"
        data-size={size}
        className={cn(avatarVariants({ size }), imageStatus === "loaded" && "bg-transparent", className)}
        {...props}
      >
        {children}
      </div>
    </AvatarContext.Provider>
  )
}
