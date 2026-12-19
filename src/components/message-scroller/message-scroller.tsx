"use client";

import * as React from "react";

import { IconArrowDown } from "../../icons";
import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";

interface MessageScrollerContextValue {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  isAtBottom: boolean;
  scrollToBottom: () => void;
}

const MessageScrollerContext =
  React.createContext<MessageScrollerContextValue | null>(null);

export function MessageScrollerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = React.useState(true);

  const scrollToBottom = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onScroll = () => {
      setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 24);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MessageScrollerContext.Provider
      value={{ viewportRef, isAtBottom, scrollToBottom }}
    >
      {children}
    </MessageScrollerContext.Provider>
  );
}

export type MessageScrollerProps = React.HTMLAttributes<HTMLDivElement>;

export function MessageScroller({
  className,
  children,
  ...props
}: MessageScrollerProps) {
  return (
    <MessageScrollerProvider>
      <div
        data-slot="message-scroller"
        className={cn(
          "relative flex h-full w-full flex-col overflow-hidden",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </MessageScrollerProvider>
  );
}

export type MessageScrollerViewportProps = React.HTMLAttributes<HTMLDivElement>;

export function MessageScrollerViewport({
  className,
  children,
  ...props
}: MessageScrollerViewportProps) {
  const ctx = React.useContext(MessageScrollerContext);
  return (
    <div
      ref={ctx?.viewportRef}
      data-slot="message-scroller-viewport"
      className={cn("scrollbar flex-1 overflow-y-auto", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export type MessageScrollerContentProps = React.HTMLAttributes<HTMLDivElement>;

export function MessageScrollerContent({
  className,
  ...props
}: MessageScrollerContentProps) {
  return (
    <div
      data-slot="message-scroller-content"
      className={cn("gap-3 p-4 flex flex-col", className)}
      {...props}
    />
  );
}

export type MessageScrollerItemProps = React.HTMLAttributes<HTMLDivElement>;

export function MessageScrollerItem({
  className,
  ...props
}: MessageScrollerItemProps) {
  return (
    <div
      data-slot="message-scroller-item"
      className={cn(className)}
      {...props}
    />
  );
}

export type MessageScrollerButtonProps = ButtonElementProps;

export function MessageScrollerButton({
  className,
  children,
  onClick,
  ...props
}: MessageScrollerButtonProps) {
  const ctx = React.useContext(MessageScrollerContext);
  if (ctx?.isAtBottom) return null;

  return (
    <Button
      type="button"
      variant="outline"
      size="xs"
      data-slot="message-scroller-button"
      onClick={(e) => {
        ctx?.scrollToBottom();
        onClick?.(e);
      }}
      className={cn(
        "bottom-3 end-3 absolute rounded-full shadow-(--shadow-md)",
        className,
      )}
      {...props}
    >
      {children ?? <IconArrowDown className="size-3.5" />}
    </Button>
  );
}
