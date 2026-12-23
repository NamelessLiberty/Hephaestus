"use client"

import * as React from "react"

import { IconAlertCircle } from "../../icons"
import { cn } from "../../lib/utils"
import { useHephaestusI18n } from "../../providers/language-provider"

export interface FormValidationError {
  name: string
  message: string
  fieldId?: string
}

export type FormFieldValidator = (value: FormDataEntryValue | null, formData: FormData) => string | null | undefined | Promise<string | null | undefined>

interface FormContextValue {
  errors: Record<string, string>
  errorList: FormValidationError[]
  setFieldError: (name: string, message: string | null) => void
  clearErrors: () => void
  isSubmitting: boolean
  isSubmitted: boolean
  registerFieldId: (name: string, id: string) => void
  getErrorId: (name: string) => string
}

const FormContext = React.createContext<FormContextValue | null>(null)

export function useFormContext(): FormContextValue | null {
  return React.useContext(FormContext)
}

export interface FormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Custom sync or async validators keyed by field `name`. */
  validators?: Record<string, FormFieldValidator>
  /** External controlled errors keyed by field `name`. */
  errors?: Record<string, string>
  /** Callback fired with validated `FormData` when all fields pass validation. */
  onValidSubmit?: (data: FormData, event: React.FormEvent<HTMLFormElement>) => void | Promise<void>
  /** Callback fired when submission fails validation. */
  onInvalidSubmit?: (errors: FormValidationError[]) => void
  /** Native `onSubmit` hook invoked after validation check. */
  onSubmit?: React.FormEventHandler<HTMLFormElement>
  /** Focus the first invalid field automatically on failed submit. Defaults to `true`. */
  focusFirstInvalid?: boolean
}

function getNativeErrorMessage(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, t: (key: string) => string): string {
  const v = el.validity
  if (v.valueMissing) return t("validation.valueMissing")
  if (v.typeMismatch) return t("validation.typeMismatch")
  if (v.patternMismatch) return t("validation.patternMismatch")
  if (v.tooShort) return t("validation.tooShort")
  if (v.tooLong) return t("validation.tooLong")
  if (v.rangeUnderflow) return t("validation.rangeUnderflow")
  if (v.rangeOverflow) return t("validation.rangeOverflow")
  if (v.stepMismatch) return t("validation.stepMismatch")
  return el.validationMessage || t("validation.typeMismatch")
}

/**
 * Accessible form container combining native constraint validation, custom sync/async validators,
 * live `aria-invalid` / `aria-errormessage` wiring, an error summary, and focus-first-invalid.
 */
export function Form({
  validators,
  errors: controlledErrors,
  onValidSubmit,
  onInvalidSubmit,
  onSubmit,
  focusFirstInvalid = true,
  noValidate = true,
  className,
  children,
  ...props
}: FormProps) {
  const { t } = useHephaestusI18n()
  const formId = React.useId()
  const formRef = React.useRef<HTMLFormElement>(null)
  const fieldIdsRef = React.useRef<Record<string, string>>({})
  const [internalErrors, setInternalErrors] = React.useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const errors = controlledErrors ?? internalErrors

  const registerFieldId = React.useCallback((name: string, id: string) => {
    fieldIdsRef.current[name] = id
  }, [])

  const getErrorId = React.useCallback((name: string) => `${formId}-err-${name}`, [formId])

  const setFieldError = React.useCallback((name: string, message: string | null) => {
    setInternalErrors((prev) => {
      if (message === null) {
        if (!(name in prev)) return prev
        const copy = { ...prev }
        delete copy[name]
        return copy
      }
      return { ...prev, [name]: message }
    })
  }, [])

  const clearErrors = React.useCallback(() => setInternalErrors({}), [])

  const errorList = React.useMemo<FormValidationError[]>(
    () => Object.entries(errors).map(([name, message]) => ({ name, message, fieldId: fieldIdsRef.current[name] })),
    [errors]
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit?.(e)
    const form = formRef.current
    if (!form) return

    setIsSubmitted(true)
    setIsSubmitting(true)
    const nextErrors: Record<string, string> = {}
    const formData = new FormData(form)

    const controls = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select"))
    for (const control of controls) {
      const name = control.name
      if (!name || control.disabled || control.type === "hidden") continue
      if (!control.checkValidity()) {
        nextErrors[name] = getNativeErrorMessage(control, t)
        control.setAttribute("aria-invalid", "true")
        control.setAttribute("aria-errormessage", getErrorId(name))
      } else {
        control.removeAttribute("aria-invalid")
      }
    }

    if (validators) {
      for (const [name, fn] of Object.entries(validators)) {
        if (nextErrors[name]) continue
        const msg = await fn(formData.get(name), formData)
        if (msg) {
          nextErrors[name] = msg
          const el = form.elements.namedItem(name)
          if (el instanceof HTMLElement) {
            el.setAttribute("aria-invalid", "true")
            el.setAttribute("aria-errormessage", getErrorId(name))
          }
        }
      }
    }

    setInternalErrors(nextErrors)
    const list = Object.entries(nextErrors).map(([name, message]) => ({
      name,
      message,
      fieldId: fieldIdsRef.current[name],
    }))

    if (list.length > 0) {
      setIsSubmitting(false)
      onInvalidSubmit?.(list)
      if (focusFirstInvalid) {
        const firstName = list[0]?.name
        const target = firstName ? form.elements.namedItem(firstName) : null
        if (target instanceof HTMLElement) {
          target.focus()
        } else if (list[0]?.fieldId) {
          document.getElementById(list[0].fieldId)?.focus()
        }
      }
      return
    }

    try {
      await onValidSubmit?.(formData, e)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <FormContext.Provider value={{ errors, errorList, setFieldError, clearErrors, isSubmitting, isSubmitted, registerFieldId, getErrorId }}>
      <form ref={formRef} data-slot="form" noValidate={noValidate} onSubmit={handleSubmit} className={cn("flex flex-col gap-4", className)} {...props}>
        {children}
      </form>
    </FormContext.Provider>
  )
}

export type FormErrorSummaryProps = React.HTMLAttributes<HTMLDivElement>

/**
 * Accessible validation error summary (`role="alert"`) listing all invalid fields with focus links.
 */
export function FormErrorSummary({ className, ...props }: FormErrorSummaryProps) {
  const ctx = React.useContext(FormContext)
  const { t } = useHephaestusI18n()

  if (!ctx || ctx.errorList.length === 0) return null

  return (
    <div
      role="alert"
      aria-live="assertive"
      data-slot="form-error-summary"
      className={cn(
        "flex flex-col gap-2 rounded-(--radius-md) border border-destructive bg-[color-mix(in_srgb,var(--destructive)_10%,var(--surface))] p-3.5 text-sm text-foreground",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2 font-semibold text-destructive">
        <IconAlertCircle className="size-4 shrink-0" aria-hidden="true" />
        <span>{t("validation.summaryTitle", { count: ctx.errorList.length })}</span>
      </div>
      <ul className="list-inside list-disc space-y-1 ps-1 text-sm">
        {ctx.errorList.map((err) => (
          <li key={err.name}>
            <button
              type="button"
              className="text-start text-foreground underline underline-offset-2 hover:text-destructive focus-visible:outline-2 focus-visible:outline-(--ring-color)"
              onClick={() => {
                const target = (err.fieldId ? document.getElementById(err.fieldId) : null) ?? document.querySelector<HTMLElement>(`[name="${CSS.escape(err.name)}"]`)
                target?.focus()
              }}
            >
              {err.name}: {err.message}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export interface FormFieldErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {
  name: string
}

/**
 * Renders the inline error message bound to a field name inside {@link Form}.
 */
export function FormFieldError({ name, className, ...props }: FormFieldErrorProps) {
  const ctx = React.useContext(FormContext)
  const message = ctx?.errors[name]
  if (!message) return null
  return (
    <p
      id={ctx.getErrorId(name)}
      role="alert"
      data-slot="form-field-error"
      className={cn("flex items-center gap-1.5 text-xs font-medium text-destructive", className)}
      {...props}
    >
      <IconAlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  )
}
