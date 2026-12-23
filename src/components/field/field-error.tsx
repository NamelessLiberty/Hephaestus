"use client"

import * as React from "react"

import { IconAlertCircle } from "../../icons"
import { cn } from "../../lib/utils"

/**
 * Single validation error entry consumed by {@link FieldError}.
 */
export type FieldErrorItem = {
  /** Human-readable error message. */
  message?: string
}

/**
 * Props accepted by {@link FieldError}.
 */
export type FieldErrorProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Array of validation error objects (duplicates with identical messages are collapsed). */
  errors?: Array<FieldErrorItem | undefined>
}

const SINGLE_ERROR_COUNT = 1

/**
 * Accessible validation error message or deduplicated error list for a {@link Field}.
 */
export function FieldError({ className, children, errors, ...props }: FieldErrorProps) {
  const content = React.useMemo(() => {
    if (children !== undefined && children !== null) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueMessages = Array.from(new Set(errors.map((item) => item?.message).filter((msg): msg is string => Boolean(msg))))

    if (uniqueMessages.length === 0) {
      return null
    }

    if (uniqueMessages.length === SINGLE_ERROR_COUNT) {
      return uniqueMessages[0]
    }

    return (
      <ul className="ms-4 gap-1 flex list-disc flex-col">
        {uniqueMessages.map((msg) => (
          <li key={msg}>{msg}</li>
        ))}
      </ul>
    )
  }, [children, errors])

  if (content === null) {
    return null
  }

  return (
    <div role="alert" data-slot="field-error" className={cn("flex items-start gap-1.5 text-start text-xs font-medium text-destructive", className)} {...props}>
      <IconAlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <div>{content}</div>
    </div>
  )
}
