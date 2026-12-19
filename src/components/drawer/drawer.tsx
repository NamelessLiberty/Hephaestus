"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "../../lib/utils";

interface DrawerContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function Drawer({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: DrawerProps) {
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
    <DrawerContext.Provider value={{ open, setOpen }}>
      {children}
    </DrawerContext.Provider>
  );
}

export type DrawerTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function DrawerTrigger({ onClick, ...props }: DrawerTriggerProps) {
  const ctx = React.useContext(DrawerContext);
  return (
    <button
      type="button"
      data-slot="drawer-trigger"
      onClick={(e) => {
        ctx?.setOpen(true);
        onClick?.(e);
      }}
      {...props}
    />
  );
}

export type DrawerCloseProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function DrawerClose({ onClick, ...props }: DrawerCloseProps) {
  const ctx = React.useContext(DrawerContext);
  return (
    <button
      type="button"
      data-slot="drawer-close"
      onClick={(e) => {
        ctx?.setOpen(false);
        onClick?.(e);
      }}
      {...props}
    />
  );
}

export interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "bottom" | "top" | "left" | "right";
}

export function DrawerContent({
  side = "bottom",
  className,
  children,
  ...props
}: DrawerContentProps) {
  const ctx = React.useContext(DrawerContext);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!ctx?.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") ctx.setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ctx]);

  if (!mounted || !ctx?.open) return null;

  const positionClass =
    side === "bottom"
      ? "inset-x-0 bottom-0 rounded-t-(--radius-lg) border-t"
      : side === "top"
        ? "inset-x-0 top-0 rounded-b-(--radius-lg) border-b"
        : side === "left"
          ? "inset-y-0 start-0 w-3/4 max-w-sm border-e"
          : "inset-y-0 end-0 w-3/4 max-w-sm border-s";

  return createPortal(
    <div className="inset-0 fixed z-50 flex">
      <div
        className="inset-0 bg-black/50 fixed backdrop-blur-[2px]"
        onClick={() => ctx.setOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        data-slot="drawer-content"
        className={cn(
          "p-5 fixed z-50 flex max-h-[85vh] flex-col border-(--border) bg-(--surface) text-(--foreground) shadow-(--shadow-lg)",
          positionClass,
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export type DrawerHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("gap-1 sm:text-start flex flex-col text-center", className)}
      {...props}
    />
  );
}

export type DrawerFooterProps = React.HTMLAttributes<HTMLDivElement>;

export function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("gap-2 pt-4 mt-auto flex flex-col", className)}
      {...props}
    />
  );
}

export type DrawerTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <h2
      data-slot="drawer-title"
      className={cn("text-base font-semibold text-(--foreground)", className)}
      {...props}
    />
  );
}

export type DrawerDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

export function DrawerDescription({
  className,
  ...props
}: DrawerDescriptionProps) {
  return (
    <p
      data-slot="drawer-description"
      className={cn("text-xs text-(--color-grey-vibrant)", className)}
      {...props}
    />
  );
}
