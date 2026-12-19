"use client";

import * as React from "react";
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconFlame,
  IconInfoCircle,
} from "../../icons";

import { cn } from "../../lib/utils";
import type { PriorityColor } from "../../types";
import { useAlert } from "./alert-context";

const DEFAULT_PRIORITY_ICONS: Record<PriorityColor, React.ReactNode> = {
  low: <IconInfoCircle className="size-3.5" aria-hidden="true" />,
  medium: <IconAlertTriangle className="size-3.5" aria-hidden="true" />,
  high: <IconAlertCircle className="size-3.5" aria-hidden="true" />,
  ultra: <IconFlame className="size-3.5" aria-hidden="true" />,
};

/**
 * Props for {@link AlertIcon}.
 */
export interface AlertIconProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Override the priority inherited from {@link Alert}. */
  priority?: PriorityColor;
  /** Visual container style: `"soft"` renders a subtle translucent badge; `"plain"` renders bare icon. Defaults to `"soft"`. */
  appearance?: "soft" | "plain";
  /** Optional custom icon or component replacing the default priority icon. */
  children?: React.ReactNode;
  /** Ref forwarded to the wrapper `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * Leading icon slot for {@link Alert}. Automatically chooses an appropriate Tabler icon
 * for the enclosing alert's `priority`, or renders custom `children`.
 *
 * @example
 * ```tsx
 * <Alert priority="ultra">
 *   <AlertIcon />
 *   <AlertHeader>Service degraded</AlertHeader>
 * </Alert>
 * ```
 */
export function AlertIcon({
  className,
  priority: priorityProp,
  appearance = "soft",
  children,
  ref,
  ...props
}: AlertIconProps) {
  const alert = useAlert();
  const priority = priorityProp ?? alert?.priority ?? "low";

  return (
    <div
      ref={ref}
      data-slot="alert-icon"
      data-priority={priority}
      className={cn(
        "flex shrink-0 items-center justify-center text-current [&_svg]:shrink-0",
        appearance === "soft"
          ? "size-7 rounded-(--radius-sm) bg-foreground/10"
          : "mt-0.5 size-4",
        className,
      )}
      {...props}
    >
      {children ?? DEFAULT_PRIORITY_ICONS[priority]}
    </div>
  );
}
