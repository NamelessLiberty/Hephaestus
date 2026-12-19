"use client";

import * as React from "react";

import type { PriorityColor } from "../../types";

/**
 * Viewport or container anchor positions supported by {@link AlertBus}.
 */
export type AlertBusPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "middle-left"
  | "middle-center"
  | "middle-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

/**
 * Input payload accepted when pushing a new alert to {@link AlertBus}.
 */
export interface AlertBusInput {
  /** Optional stable identifier; auto-generated when omitted. */
  id?: string;
  /** Priority severity used for styling and sorting (higher priority renders on top). Defaults to `"low"`. */
  priority?: PriorityColor;
  /** Auto-dismiss timeout in milliseconds. */
  duration?: number;
  /** Whether the close icon button is shown. Defaults to `true`. */
  closable?: boolean;
  /** Header text or component rendered inside {@link AlertHeader}. */
  header?: React.ReactNode;
  /** Body text or component rendered inside {@link AlertBody}. */
  body?: React.ReactNode;
  /** Custom icon node, `undefined` for default priority icon, or `false` to hide the icon. */
  icon?: React.ReactNode | false;
  /** Action controls rendered inside {@link AlertControls} beneath the content. */
  controls?: React.ReactNode;
  /** Callback invoked when the alert is dismissed. */
  onClose?: () => void;
}

/**
 * Normalized alert entry stored inside {@link AlertBusContext}.
 */
export interface AlertBusRecord extends AlertBusInput {
  /** Unique identifier for this alert entry. */
  id: string;
  /** Resolved priority severity. */
  priority: PriorityColor;
  /** Monotonic insertion sequence used to preserve FIFO order within the same priority. */
  sequence: number;
}

/**
 * Value exposed by {@link AlertBusContext} and {@link useAlertBus}.
 */
export interface AlertBusContextValue {
  /** Alerts sorted by priority descending, then insertion order ascending. */
  alerts: AlertBusRecord[];
  /** Adds a new alert (or replaces an existing one with the same `id`) and returns its `id`. */
  addAlert: (alert: AlertBusInput) => string;
  /** Removes an alert by `id` without invoking its `onClose` callback. */
  removeAlert: (id: string) => void;
  /** Updates fields on an existing alert by `id`. */
  updateAlert: (id: string, patch: Partial<AlertBusInput>) => void;
  /** Removes all active alerts from the bus. */
  clearAlerts: () => void;
}

const PRIORITY_RANK: Record<PriorityColor, number> = {
  ultra: 4,
  high: 3,
  medium: 2,
  low: 1,
};

/**
 * Sorts alerts by priority descending (higher on top) and insertion sequence ascending (FIFO).
 *
 * @param items - Unsorted alert records.
 * @returns New sorted array of alert records.
 */
export function sortAlertBusItems(items: AlertBusRecord[]): AlertBusRecord[] {
  return [...items].sort((a, b) => {
    const rankDiff = PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
    if (rankDiff !== 0) return rankDiff;
    return a.sequence - b.sequence;
  });
}

/**
 * React context storing queued alerts and bus mutation methods.
 */
export const AlertBusContext = React.createContext<AlertBusContextValue | null>(
  null,
);

export type AlertBusBridgeHandlers = Pick<
  AlertBusContextValue,
  "addAlert" | "removeAlert" | "updateAlert" | "clearAlerts"
>;

let activeBridgeHandlers: AlertBusBridgeHandlers | null = null;

/**
 * Returns the currently mounted {@link AlertBusProvider} handlers, if any.
 */
export function getAlertBusBridgeHandlers(): AlertBusBridgeHandlers | null {
  return activeBridgeHandlers;
}

/**
 * Props for {@link AlertBusProvider}.
 */
export interface AlertBusProviderProps {
  /** Application subtree with access to {@link useAlertBus}. */
  children: React.ReactNode;
}

/**
 * Provides alert queue state and imperative helpers (`addAlert`, `removeAlert`, `updateAlert`, `clearAlerts`)
 * for {@link AlertBus} and {@link useAlertBus}.
 *
 * @example
 * ```tsx
 * <AlertBusProvider>
 *   <App />
 *   <AlertBus position="top-right" />
 * </AlertBusProvider>
 * ```
 */
export function AlertBusProvider({ children }: AlertBusProviderProps) {
  const [items, setItems] = React.useState<AlertBusRecord[]>([]);
  const sequenceRef = React.useRef(0);

  const addAlert = React.useCallback((input: AlertBusInput): string => {
    const id = input.id ?? `alert-${++sequenceRef.current}`;
    const sequence = ++sequenceRef.current;
    const record: AlertBusRecord = {
      ...input,
      id,
      priority: input.priority ?? "low",
      closable: input.closable ?? true,
      sequence,
    };

    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        const next = prev.map((item) =>
          item.id === id ? { ...record, sequence: existing.sequence } : item,
        );
        return sortAlertBusItems(next);
      }
      return sortAlertBusItems([...prev, record]);
    });

    return id;
  }, []);

  const removeAlert = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateAlert = React.useCallback(
    (id: string, patch: Partial<AlertBusInput>) => {
      setItems((prev) =>
        sortAlertBusItems(
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  ...patch,
                  id,
                  priority: patch.priority ?? item.priority,
                }
              : item,
          ),
        ),
      );
    },
    [],
  );

  const clearAlerts = React.useCallback(() => {
    setItems([]);
  }, []);

  React.useEffect(() => {
    const handlers: AlertBusBridgeHandlers = {
      addAlert,
      removeAlert,
      updateAlert,
      clearAlerts,
    };
    activeBridgeHandlers = handlers;
    return () => {
      if (activeBridgeHandlers === handlers) {
        activeBridgeHandlers = null;
      }
    };
  }, [addAlert, removeAlert, updateAlert, clearAlerts]);

  const value = React.useMemo<AlertBusContextValue>(
    () => ({
      alerts: items,
      addAlert,
      removeAlert,
      updateAlert,
      clearAlerts,
    }),
    [items, addAlert, removeAlert, updateAlert, clearAlerts],
  );

  return (
    <AlertBusContext.Provider value={value}>
      {children}
    </AlertBusContext.Provider>
  );
}

/**
 * Returns the {@link AlertBusContextValue} from the nearest {@link AlertBusProvider}.
 *
 * @throws If called outside an {@link AlertBusProvider}.
 */
export function useAlertBus(): AlertBusContextValue {
  const ctx = React.useContext(AlertBusContext);
  if (!ctx) {
    throw new Error("useAlertBus must be used within an AlertBusProvider");
  }
  return ctx;
}
