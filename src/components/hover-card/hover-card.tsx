"use client";

import * as React from "react";

import { cn } from "../../lib/utils";

interface HoverCardContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(
  null,
);

export interface HoverCardProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function HoverCard({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: HoverCardProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internal;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternal(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  return (
    <HoverCardContext.Provider value={{ open, setOpen }}>
      <div
        data-slot="hover-card"
        className="relative inline-block"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </div>
    </HoverCardContext.Provider>
  );
}

export type HoverCardTriggerProps = React.HTMLAttributes<HTMLSpanElement>;

export function HoverCardTrigger({
  className,
  ...props
}: HoverCardTriggerProps) {
  return (
    <span
      data-slot="hover-card-trigger"
      className={cn("inline-flex cursor-pointer", className)}
      {...props}
    />
  );
}

export type HoverCardContentProps = React.HTMLAttributes<HTMLDivElement>;

export function HoverCardContent({
  className,
  ...props
}: HoverCardContentProps) {
  const ctx = React.useContext(HoverCardContext);
  if (!ctx?.open) return null;

  return (
    <div
      data-slot="hover-card-content"
      className={cn(
        "start-0 mt-2 w-64 p-3 text-xs absolute top-full z-50 rounded-(--radius-md) border border-(--border) bg-(--surface) text-(--foreground) shadow-(--shadow-md)",
        className,
      )}
      {...props}
    />
  );
}
