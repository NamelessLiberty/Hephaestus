import * as React from "react";

import { cn } from "../../lib/utils";
import { Button } from "../button/button";

export type AttachmentProps = React.HTMLAttributes<HTMLDivElement>;

export function Attachment({ className, ...props }: AttachmentProps) {
  return (
    <div
      data-slot="attachment"
      className={cn(
        "gap-3 p-2.5 text-xs flex items-center rounded-(--radius-md) border border-(--border) bg-(--surface)",
        className,
      )}
      {...props}
    />
  );
}

export type AttachmentGroupProps = React.HTMLAttributes<HTMLDivElement>;

export function AttachmentGroup({ className, ...props }: AttachmentGroupProps) {
  return (
    <div
      data-slot="attachment-group"
      className={cn("gap-2 flex flex-wrap", className)}
      {...props}
    />
  );
}

export type AttachmentMediaProps = React.HTMLAttributes<HTMLDivElement>;

export function AttachmentMedia({ className, ...props }: AttachmentMediaProps) {
  return (
    <div
      data-slot="attachment-media"
      className={cn(
        "size-9 flex shrink-0 items-center justify-center overflow-hidden rounded-(--radius-sm) bg-(--accent) text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export type AttachmentContentProps = React.HTMLAttributes<HTMLDivElement>;

export function AttachmentContent({
  className,
  ...props
}: AttachmentContentProps) {
  return (
    <div
      data-slot="attachment-content"
      className={cn("min-w-0 gap-0.5 flex flex-1 flex-col", className)}
      {...props}
    />
  );
}

export type AttachmentTitleProps = React.HTMLAttributes<HTMLDivElement>;

export function AttachmentTitle({ className, ...props }: AttachmentTitleProps) {
  return (
    <div
      data-slot="attachment-title"
      className={cn("font-medium truncate text-(--foreground)", className)}
      {...props}
    />
  );
}

export type AttachmentDescriptionProps = React.HTMLAttributes<HTMLDivElement>;

export function AttachmentDescription({
  className,
  ...props
}: AttachmentDescriptionProps) {
  return (
    <div
      data-slot="attachment-description"
      className={cn(
        "truncate text-[11px] text-(--color-grey-vibrant)",
        className,
      )}
      {...props}
    />
  );
}

export type AttachmentActionsProps = React.HTMLAttributes<HTMLDivElement>;

export function AttachmentActions({
  className,
  ...props
}: AttachmentActionsProps) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn("gap-1 flex shrink-0 items-center", className)}
      {...props}
    />
  );
}

export type AttachmentActionProps = React.ComponentProps<typeof Button>;

export function AttachmentAction({
  variant = "ghost",
  size = "xs",
  ...props
}: AttachmentActionProps) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant}
      size={size}
      {...props}
    />
  );
}

export type AttachmentTriggerProps = React.ComponentProps<typeof Button>;

export function AttachmentTrigger({
  variant = "outline",
  size = "s",
  ...props
}: AttachmentTriggerProps) {
  return (
    <Button
      data-slot="attachment-trigger"
      variant={variant}
      size={size}
      {...props}
    />
  );
}
