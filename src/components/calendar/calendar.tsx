"use client"

import * as React from "react"
import { IconChevronLeft, IconChevronRight } from "../../icons"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { buildIntlLocale, formatHephaestusDate, formatHephaestusNumber } from "../../lib/intl-format"
import type { CalendarSystemId, NumberingSystemId } from "../../lib/intl-format"
import { useHephaestusI18n } from "../../providers/language-provider"
import { Button } from "../button/button"
import { Select } from "../select/select"
import { SelectContent } from "../select/select-content"
import { SelectItem } from "../select/select-item"
import { SelectTrigger } from "../select/select-trigger"
import { SelectValue } from "../select/select-value"

const DAYS_IN_WEEK = 7
const GRID_CELL_COUNT = 42
const MONTHS_IN_YEAR = 12
const YEAR_RANGE_OFFSET = 50
const YEAR_RANGE_TOTAL = 101
const REFERENCE_YEAR = 2024
const SUNDAY_DAY_IN_JAN_2024 = 7

/**
 * Date range value used by {@link Calendar} when `mode="range"`.
 */
export interface CalendarDateRange {
  /** Range start date. */
  from?: Date
  /** Range end date. */
  to?: Date
}

/**
 * Supported selection modes for {@link Calendar}.
 */
export type CalendarMode = "single" | "range" | "multiple"

/**
 * Supported header navigation styles for {@link Calendar}.
 */
export type CalendarCaptionLayout = "label" | "dropdown"

/**
 * Supported surface effects for {@link Calendar}.
 */
export type CalendarEffect = "none" | "frost" | "blur"

const calendarVariants = cva("p-3 w-fit rounded-(--radius-md) border border-border bg-surface text-foreground shadow-(--shadow-sm) select-none", {
  variants: {
    effect: {
      none: "",
      frost: "border border-frost-border bg-(--frost-bg) shadow-(--frost-highlight) [backdrop-filter:blur(var(--frost-blur))_saturate(var(--frost-saturate))]",
      blur: "bg-[color-mix(in_srgb,var(--surface)_60%,transparent)] [backdrop-filter:blur(var(--blur-med))]",
    },
  },
  defaultVariants: {
    effect: "none",
  },
})

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function isSameDay(a: Date | undefined, b: Date | undefined): boolean {
  if (!a || !b) return false
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1)
}

function buildMonthGrid(monthDate: Date, weekStartsOn: 0 | 1): Date[] {
  const firstOfMonth = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1)
  const dayOfWeek = firstOfMonth.getDay()
  const leadingOffset = (dayOfWeek - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK
  const gridStart = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1 - leadingOffset)
  return Array.from({ length: GRID_CELL_COUNT }, (_, idx) => {
    const d = new Date(gridStart)
    d.setDate(gridStart.getDate() + idx)
    return d
  })
}

function getWeekdayHeaders(intlLocale: string | undefined, weekStartsOn: 0 | 1): string[] {
  let fmt: Intl.DateTimeFormat
  try {
    fmt = new Intl.DateTimeFormat(intlLocale, { weekday: "short" })
  } catch {
    fmt = new Intl.DateTimeFormat("en", { weekday: "short" })
  }
  const baseSunday = new Date(REFERENCE_YEAR, 0, SUNDAY_DAY_IN_JAN_2024)
  return Array.from({ length: DAYS_IN_WEEK }, (_, idx) => {
    const d = new Date(baseSunday)
    d.setDate(baseSunday.getDate() + ((idx + weekStartsOn) % DAYS_IN_WEEK))
    return fmt.format(d)
  })
}

function getMonthNames(intlLocale: string | undefined, calendar: CalendarSystemId, numberingSystem: NumberingSystemId): string[] {
  return Array.from({ length: MONTHS_IN_YEAR }, (_, m) =>
    formatHephaestusDate(new Date(REFERENCE_YEAR, m, 1), {
      locale: intlLocale,
      calendar,
      numberingSystem,
      month: "long",
    })
  )
}

function isDateDisabled(day: Date, minDate?: Date, maxDate?: Date, disabled?: (date: Date) => boolean): boolean {
  const normalized = startOfDay(day).getTime()
  if (minDate && normalized < startOfDay(minDate).getTime()) return true
  if (maxDate && normalized > startOfDay(maxDate).getTime()) return true
  return disabled ? disabled(day) : false
}

function resolveNextSelection(mode: CalendarMode, day: Date, current: Date | CalendarDateRange | Date[] | undefined): Date | CalendarDateRange | Date[] {
  const clicked = startOfDay(day)
  if (mode === "single") return clicked
  if (mode === "multiple") {
    const list = Array.isArray(current) ? current : []
    const exists = list.some((d) => isSameDay(d, clicked))
    return exists ? list.filter((d) => !isSameDay(d, clicked)) : [...list, clicked]
  }
  const range = (current && !Array.isArray(current) && !(current instanceof Date) ? current : {}) as CalendarDateRange
  if (!range.from || (range.from && range.to)) {
    return { from: clicked, to: undefined }
  }
  return clicked.getTime() < startOfDay(range.from).getTime() ? { from: clicked, to: range.from } : { from: range.from, to: clicked }
}

/**
 * Props accepted by {@link Calendar}.
 */
export interface CalendarProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onSelect" | "defaultValue"> {
  /** Selection mode. Defaults to `"single"`. */
  mode?: CalendarMode
  /** Controlled selection value (`Date`, `CalendarDateRange`, or `Date[]`). */
  selected?: Date | CalendarDateRange | Date[]
  /** Initial uncontrolled selection value. */
  defaultSelected?: Date | CalendarDateRange | Date[]
  /** Callback fired when a date or range is selected. */
  onSelect?: (value: Date | CalendarDateRange | Date[] | undefined) => void
  /** Controlled visible month. */
  month?: Date
  /** Initial uncontrolled visible month. */
  defaultMonth?: Date
  /** Callback fired when the visible month changes. */
  onMonthChange?: (month: Date) => void
  /** Header navigation layout. Defaults to `"label"`. */
  captionLayout?: CalendarCaptionLayout
  /** Number of side-by-side months to display. Defaults to `1`. */
  numberOfMonths?: number
  /** First day of the week (`0` Sunday, `1` Monday). Defaults to `1`. */
  weekStartsOn?: 0 | 1
  /** Renders days from adjacent months. Defaults to `true`. */
  showOutsideDays?: boolean
  /** Earliest selectable date. */
  minDate?: Date
  /** Latest selectable date. */
  maxDate?: Date
  /** Predicate returning `true` for dates that cannot be selected. */
  disabled?: (date: Date) => boolean
  /** BCP 47 locale tag for weekday and month names. Defaults to `LanguageProvider` locale. */
  locale?: string
  /** Calendar system override (all 13 supported calendars). Defaults to `LanguageProvider` calendarSystem. */
  calendarSystem?: CalendarSystemId
  /** Numbering system override (`latn`, `arab`, `hanidec`, `deva`, `beng`). Defaults to `LanguageProvider` numberingSystem. */
  numberingSystem?: NumberingSystemId
  /** Surface effect. Defaults to `"none"`. */
  effect?: CalendarEffect
}

interface DayCellProps {
  day: Date
  monthDate: Date
  today: Date
  mode: CalendarMode
  selected: Date | CalendarDateRange | Date[] | undefined
  showOutsideDays: boolean
  isDisabled: boolean
  dayFormatter: (day: number) => string
  onPick: (day: Date) => void
}

function CalendarDayCell({ day, monthDate, today, mode, selected, showOutsideDays, isDisabled, dayFormatter, onPick }: DayCellProps) {
  const isOutside = day.getMonth() !== monthDate.getMonth()
  if (isOutside && !showOutsideDays) {
    return <div className="size-8" />
  }

  const isToday = isSameDay(day, today)
  let isSelected = false
  let isRangeStart = false
  let isRangeEnd = false
  let isInRange = false

  if (mode === "single" && selected instanceof Date) {
    isSelected = isSameDay(day, selected)
  } else if (mode === "multiple" && Array.isArray(selected)) {
    isSelected = selected.some((d) => isSameDay(day, d))
  } else if (mode === "range" && selected && !(selected instanceof Date) && !Array.isArray(selected)) {
    isRangeStart = isSameDay(day, selected.from)
    isRangeEnd = isSameDay(day, selected.to)
    isSelected = isRangeStart || isRangeEnd
    if (selected.from && selected.to) {
      const t = startOfDay(day).getTime()
      isInRange = t > startOfDay(selected.from).getTime() && t < startOfDay(selected.to).getTime()
    }
  }

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => onPick(day)}
      aria-pressed={isSelected || undefined}
      data-selected={isSelected ? "true" : undefined}
      data-today={isToday ? "true" : undefined}
      className={cn(
        "size-8 text-xs font-medium relative flex cursor-pointer items-center justify-center rounded-(--radius-sm) transition-colors outline-none",
        "hover:bg-accent hover:text-accent-foreground focus-visible:shadow-(--focus-ring)",
        "disabled:pointer-events-none disabled:opacity-35",
        isOutside && "text-muted-foreground font-normal",
        isToday && !isSelected && "border border-primary/60 text-foreground",
        isInRange && "rounded-none bg-[color-mix(in_srgb,var(--primary)_20%,transparent)]",
        isRangeStart && "rounded-s-(--radius-sm) rounded-e-none",
        isRangeEnd && "rounded-s-none rounded-e-(--radius-sm)",
        isRangeStart && isRangeEnd && "rounded-(--radius-sm)",
        isSelected && "text-white bg-primary hover:bg-primary"
      )}
    >
      {dayFormatter(day.getDate())}
    </button>
  )
}

interface MonthPanelProps {
  monthDate: Date
  monthIdx: number
  numberOfMonths: number
  captionLayout: CalendarCaptionLayout
  monthNames: string[]
  years: number[]
  monthFormatter: Intl.DateTimeFormat
  dayFormatter: (day: number) => string
  yearFormatter: (year: number) => string
  weekdays: string[]
  weekStartsOn: 0 | 1
  today: Date
  mode: CalendarMode
  selected: Date | CalendarDateRange | Date[] | undefined
  showOutsideDays: boolean
  minDate?: Date
  maxDate?: Date
  disabled?: (date: Date) => boolean
  onPrev: () => void
  onNext: () => void
  onSetMonth: (next: Date) => void
  onPick: (day: Date) => void
}

function CalendarDropdownCaption({ monthDate, monthNames, years, yearFormatter, onSetMonth }: { monthDate: Date; monthNames: string[]; years: number[]; yearFormatter: (year: number) => string; onSetMonth: (next: Date) => void }) {
  return (
    <div className="gap-1.5 flex items-center">
      <Select value={String(monthDate.getMonth())} onValueChange={(m) => onSetMonth(new Date(monthDate.getFullYear(), Number(m), 1))}>
        <SelectTrigger size="s" className="w-28">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {monthNames.map((label, idx) => (
            <SelectItem key={idx} value={String(idx)}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={String(monthDate.getFullYear())} onValueChange={(y) => onSetMonth(new Date(Number(y), monthDate.getMonth(), 1))}>
        <SelectTrigger size="s" className="w-20">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {years.map((yr) => (
            <SelectItem key={yr} value={String(yr)}>
              {yearFormatter(yr)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function CalendarMonthPanel({
  monthDate,
  monthIdx,
  numberOfMonths,
  captionLayout,
  monthNames,
  years,
  monthFormatter,
  dayFormatter,
  yearFormatter,
  weekdays,
  weekStartsOn,
  today,
  mode,
  selected,
  showOutsideDays,
  minDate,
  maxDate,
  disabled,
  onPrev,
  onNext,
  onSetMonth,
  onPick,
}: MonthPanelProps) {
  const grid = buildMonthGrid(monthDate, weekStartsOn)

  return (
    <div className="space-y-3">
      <div className="gap-2 flex items-center justify-between">
        {monthIdx === 0 ? (
          <Button variant="icon" size="xs" iconOnly aria-label="Previous month" onClick={onPrev}>
            <IconChevronLeft className="rtl:rotate-180" />
          </Button>
        ) : (
          <span className="size-6" />
        )}

        {captionLayout === "dropdown" && monthIdx === 0 ? (
          <CalendarDropdownCaption monthDate={monthDate} monthNames={monthNames} years={years} yearFormatter={yearFormatter} onSetMonth={onSetMonth} />
        ) : (
          <span className="text-sm font-semibold font-heading">{monthFormatter.format(monthDate)}</span>
        )}

        {monthIdx === numberOfMonths - 1 ? (
          <Button variant="icon" size="xs" iconOnly aria-label="Next month" onClick={onNext}>
            <IconChevronRight className="rtl:rotate-180" />
          </Button>
        ) : (
          <span className="size-6" />
        )}
      </div>

      <div className="gap-1 grid grid-cols-7 text-center">
        {weekdays.map((wd) => (
          <div key={wd} className="size-8 font-medium flex items-center justify-center text-[11px] text-grey">
            {wd}
          </div>
        ))}
        {grid.map((day, idx) => (
          <CalendarDayCell key={idx} day={day} monthDate={monthDate} today={today} mode={mode} selected={selected} showOutsideDays={showOutsideDays} isDisabled={isDateDisabled(day, minDate, maxDate, disabled)} dayFormatter={dayFormatter} onPick={onPick} />
        ))}
      </div>
    </div>
  )
}

/**
 * Pure React calendar supporting single, multiple, and range date selection,
 * multi-month views, and label or dropdown month/year navigation.
 */
export function Calendar({
  className,
  mode = "single",
  selected: selectedProp,
  defaultSelected,
  onSelect,
  month: monthProp,
  defaultMonth,
  onMonthChange,
  captionLayout = "label",
  numberOfMonths = 1,
  weekStartsOn = 1,
  showOutsideDays = true,
  minDate,
  maxDate,
  disabled,
  locale,
  calendarSystem,
  numberingSystem,
  effect = "none",
  ...props
}: CalendarProps) {
  const i18n = useHephaestusI18n()
  const activeLocale = locale ?? i18n.locale
  const activeCalendar = calendarSystem ?? i18n.calendarSystem
  const activeNumberingSystem = numberingSystem ?? i18n.numberingSystem
  const intlLocale = React.useMemo(
    () => buildIntlLocale(activeLocale, { calendar: activeCalendar, numberingSystem: activeNumberingSystem }),
    [activeLocale, activeCalendar, activeNumberingSystem]
  )

  const isSelControlled = selectedProp !== undefined
  const [internalSel, setInternalSel] = React.useState(defaultSelected)
  const selected = isSelControlled ? selectedProp : internalSel

  const isMonthControlled = monthProp !== undefined
  const [internalMonth, setInternalMonth] = React.useState(() => defaultMonth ?? new Date(REFERENCE_YEAR, 0, 1))
  const [today, setToday] = React.useState<Date>(() => new Date(REFERENCE_YEAR, 0, 1))
  const activeMonth = isMonthControlled ? monthProp : internalMonth

  React.useEffect(() => {
    const now = startOfDay(new Date())
    setToday(now)
    if (!isMonthControlled && !defaultMonth) {
      setInternalMonth(now)
    }
  }, [isMonthControlled, defaultMonth])

  const setActiveMonth = (next: Date) => {
    const normalized = new Date(next.getFullYear(), next.getMonth(), 1)
    if (!isMonthControlled) setInternalMonth(normalized)
    onMonthChange?.(normalized)
  }

  const handlePick = (day: Date) => {
    const next = resolveNextSelection(mode, day, selected)
    if (!isSelControlled) setInternalSel(next)
    onSelect?.(next)
  }

  const weekdays = React.useMemo(() => getWeekdayHeaders(intlLocale, weekStartsOn), [intlLocale, weekStartsOn])
  const monthNames = React.useMemo(
    () => getMonthNames(activeLocale, activeCalendar, activeNumberingSystem),
    [activeLocale, activeCalendar, activeNumberingSystem]
  )
  const monthFormatter = React.useMemo(() => {
    try {
      return new Intl.DateTimeFormat(intlLocale, {
        month: "long",
        year: "numeric",
        calendar: activeCalendar,
        numberingSystem: activeNumberingSystem,
      })
    } catch {
      return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" })
    }
  }, [intlLocale, activeLocale, activeCalendar, activeNumberingSystem])
  const dayFormatter = React.useCallback(
    (day: number) =>
      formatHephaestusNumber(day, {
        locale: activeLocale,
        style: "decimal",
        numberingSystem: activeNumberingSystem,
      }),
    [activeLocale, activeNumberingSystem]
  )
  const yearFormatter = React.useCallback(
    (year: number) =>
      formatHephaestusNumber(year, {
        locale: activeLocale,
        style: "decimal",
        numberingSystem: activeNumberingSystem,
        maximumFractionDigits: 0,
      }).replace(/[,.\s\u00a0\u202f]/g, ""),
    [activeLocale, activeNumberingSystem]
  )
  const baseYear = activeMonth.getFullYear()
  const years = React.useMemo(() => Array.from({ length: YEAR_RANGE_TOTAL }, (_, i) => baseYear - YEAR_RANGE_OFFSET + i), [baseYear])

  const monthsToRender = Array.from({ length: numberOfMonths }, (_, offset) => addMonths(activeMonth, offset))

  return (
    <div
      data-slot="calendar"
      data-calendar={activeCalendar}
      data-numbering-system={activeNumberingSystem}
      className={cn(calendarVariants({ effect }), className)}
      {...props}
    >
      <div className="gap-6 flex flex-wrap">
        {monthsToRender.map((monthDate, monthIdx) => (
          <CalendarMonthPanel
            key={monthIdx}
            monthDate={monthDate}
            monthIdx={monthIdx}
            numberOfMonths={numberOfMonths}
            captionLayout={captionLayout}
            monthNames={monthNames}
            years={years}
            monthFormatter={monthFormatter}
            dayFormatter={dayFormatter}
            yearFormatter={yearFormatter}
            weekdays={weekdays}
            weekStartsOn={weekStartsOn}
            today={today}
            mode={mode}
            selected={selected}
            showOutsideDays={showOutsideDays}
            minDate={minDate}
            maxDate={maxDate}
            disabled={disabled}
            onPrev={() => setActiveMonth(addMonths(activeMonth, -1))}
            onNext={() => setActiveMonth(addMonths(activeMonth, 1))}
            onSetMonth={setActiveMonth}
            onPick={handlePick}
          />
        ))}
      </div>
    </div>
  )
}
