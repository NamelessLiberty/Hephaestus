"use client";

import * as React from "react";

import { IconCheck } from "../../icons";
import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { Input } from "../input/input";

interface QuestionnaireContextValue {
  step: number;
  totalSteps: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  setTotalSteps: React.Dispatch<React.SetStateAction<number>>;
  selected: string[];
  toggleChoice: (value: string) => void;
}

const QuestionnaireContext =
  React.createContext<QuestionnaireContextValue | null>(null);

export interface QuestionnaireProps extends React.HTMLAttributes<HTMLDivElement> {
  onComplete?: (values: string[]) => void;
}

export function Questionnaire({
  className,
  children,
  ...props
}: QuestionnaireProps) {
  const [step, setStep] = React.useState(0);
  const [totalSteps, setTotalSteps] = React.useState(1);
  const [selected, setSelected] = React.useState<string[]>([]);

  const toggleChoice = React.useCallback((value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  }, []);

  return (
    <QuestionnaireContext.Provider
      value={{
        step,
        totalSteps,
        setStep,
        setTotalSteps,
        selected,
        toggleChoice,
      }}
    >
      <div
        data-slot="questionnaire"
        className={cn(
          "gap-4 p-5 flex w-full flex-col rounded-(--radius-lg) border border-(--border) bg-(--surface)",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </QuestionnaireContext.Provider>
  );
}

export type QuestionnaireItemProps = React.HTMLAttributes<HTMLDivElement>;

export function QuestionnaireItem({
  className,
  ...props
}: QuestionnaireItemProps) {
  return (
    <div
      data-slot="questionnaire-item"
      className={cn("gap-3 flex flex-col", className)}
      {...props}
    />
  );
}

export type QuestionnaireTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

export function QuestionnaireTitle({
  className,
  ...props
}: QuestionnaireTitleProps) {
  return (
    <h3
      data-slot="questionnaire-title"
      className={cn("text-base font-semibold text-(--foreground)", className)}
      {...props}
    />
  );
}

export type QuestionnaireDescriptionProps =
  React.HTMLAttributes<HTMLParagraphElement>;

export function QuestionnaireDescription({
  className,
  ...props
}: QuestionnaireDescriptionProps) {
  return (
    <p
      data-slot="questionnaire-description"
      className={cn("text-xs text-(--color-grey-vibrant)", className)}
      {...props}
    />
  );
}

export type QuestionnaireChoicesProps = React.HTMLAttributes<HTMLDivElement>;

export function QuestionnaireChoices({
  className,
  ...props
}: QuestionnaireChoicesProps) {
  return (
    <div
      data-slot="questionnaire-choices"
      className={cn("gap-2 flex flex-col", className)}
      {...props}
    />
  );
}

export interface QuestionnaireChoiceProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value?: string;
  selected?: boolean;
}

export function QuestionnaireChoice({
  value,
  selected: selectedProp,
  className,
  children,
  onClick,
  ...props
}: QuestionnaireChoiceProps) {
  const ctx = React.useContext(QuestionnaireContext);
  const isSelected =
    selectedProp ?? (value ? ctx?.selected.includes(value) : false);

  return (
    <button
      type="button"
      data-slot="questionnaire-choice"
      data-selected={isSelected ? "true" : "false"}
      onClick={(e) => {
        if (value) ctx?.toggleChoice(value);
        onClick?.(e);
      }}
      className={cn(
        "gap-3 px-3.5 py-2.5 text-xs flex w-full items-center justify-between rounded-(--radius-md) border text-start transition-colors",
        isSelected
          ? "border-(--color-primary-vibrant) bg-(--color-primary-vibrant)/10 text-(--foreground)"
          : "border-(--border) bg-transparent text-(--foreground) hover:bg-(--accent)",
        className,
      )}
      {...props}
    >
      <div className="gap-0.5 flex flex-1 flex-col">{children}</div>
      {isSelected && (
        <IconCheck className="size-4 shrink-0 text-(--color-primary-vibrant)" />
      )}
    </button>
  );
}

export type QuestionnaireChoiceDescriptionProps =
  React.HTMLAttributes<HTMLSpanElement>;

export function QuestionnaireChoiceDescription({
  className,
  ...props
}: QuestionnaireChoiceDescriptionProps) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("text-[11px] text-(--color-grey-vibrant)", className)}
      {...props}
    />
  );
}

export type QuestionnaireInputProps = React.ComponentProps<typeof Input>;

export function QuestionnaireInput(props: QuestionnaireInputProps) {
  return <Input data-slot="questionnaire-input" {...props} />;
}

export type QuestionnaireErrorProps =
  React.HTMLAttributes<HTMLParagraphElement>;

export function QuestionnaireError({
  className,
  ...props
}: QuestionnaireErrorProps) {
  return (
    <p
      data-slot="questionnaire-error"
      className={cn("text-xs text-(--color-negative-vibrant)", className)}
      {...props}
    />
  );
}

export type QuestionnaireProgressProps = React.HTMLAttributes<HTMLDivElement>;

export function QuestionnaireProgress({
  className,
  ...props
}: QuestionnaireProgressProps) {
  const ctx = React.useContext(QuestionnaireContext);
  const pct = ctx
    ? Math.min(
        100,
        Math.round(((ctx.step + 1) / Math.max(1, ctx.totalSteps)) * 100),
      )
    : 0;
  return (
    <div
      data-slot="questionnaire-progress"
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-(--accent)",
        className,
      )}
      {...props}
    >
      <div
        className="h-full bg-(--color-primary-vibrant) transition-all duration-200"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export type QuestionnaireActionsProps = React.HTMLAttributes<HTMLDivElement>;

export function QuestionnaireActions({
  className,
  ...props
}: QuestionnaireActionsProps) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn("gap-2 pt-2 flex items-center justify-end", className)}
      {...props}
    />
  );
}

export type QuestionnairePreviousProps = ButtonElementProps;

export function QuestionnairePrevious({
  onClick,
  ...props
}: QuestionnairePreviousProps) {
  const ctx = React.useContext(QuestionnaireContext);
  return (
    <Button
      variant="ghost"
      size="s"
      data-slot="questionnaire-previous"
      onClick={(e) => {
        ctx?.setStep((s) => Math.max(0, s - 1));
        onClick?.(e);
      }}
      {...props}
    />
  );
}

export type QuestionnaireNextProps = ButtonElementProps;

export function QuestionnaireNext({
  onClick,
  ...props
}: QuestionnaireNextProps) {
  const ctx = React.useContext(QuestionnaireContext);
  return (
    <Button
      variant="primary"
      size="s"
      data-slot="questionnaire-next"
      onClick={(e) => {
        ctx?.setStep((s) => s + 1);
        onClick?.(e);
      }}
      {...props}
    />
  );
}

export type QuestionnaireSkipProps = React.ComponentProps<typeof Button>;

export function QuestionnaireSkip(props: QuestionnaireSkipProps) {
  return (
    <Button
      variant="ghost"
      size="s"
      data-slot="questionnaire-skip"
      {...props}
    />
  );
}

export type QuestionnaireSubmitProps = React.ComponentProps<typeof Button>;

export function QuestionnaireSubmit(props: QuestionnaireSubmitProps) {
  return (
    <Button
      variant="primary"
      size="s"
      data-slot="questionnaire-submit"
      {...props}
    />
  );
}
