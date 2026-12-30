"use client"

import * as React from "react"

import { Button } from "../button/button"
import type { ButtonElementProps } from "../button/button"
import { useHephaestusI18n } from "../../providers/language-provider"
import { useDialog } from "./dialog-context"

/**
 * Props for {@link DialogAction}.
 */
export interface DialogActionProps extends ButtonElementProps {
  /**
   * Automatically closes the dialog after `onClick` completes (unless `event.defaultPrevented`).
   * Defaults to `true`.
   */
  closeOnClick?: boolean
}

/**
 * Primary confirmation button for {@link DialogFooter}. Defaults to `variant="primary"`
 * and closes the enclosing {@link Dialog} on click unless `closeOnClick={false}`.
 *
 * @example
 * ```tsx
 * <DialogAction variant="destructive" onClick={handleDelete}>
 *   Delete
 * </DialogAction>
 * ```
 */
export function DialogAction({ variant = "primary", closeOnClick = true, onClick, children, ...props }: DialogActionProps) {
  const { setOpen } = useDialog()
  const { t } = useHephaestusI18n()

  return (
    <Button
      data-slot="dialog-action"
      variant={variant}
      onClick={(event) => {
        onClick?.(event)
        if (closeOnClick && !event.defaultPrevented) {
          setOpen(false)
        }
      }}
      {...props}
    >
      {children ?? t("common.confirm")}
    </Button>
  )
}
