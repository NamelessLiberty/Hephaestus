import type * as React from "react";

import type { PriorityColor } from "../../types";
import { getAlertBusBridgeHandlers } from "./alert-bus-context";

const DEFAULT_TOAST_DURATION_MS = 4000;

/**
 * Options accepted by {@link toast} helper methods.
 */
export interface ToastOptions {
  /** Optional stable identifier; auto-generated when omitted. */
  id?: string | number;
  /** Secondary description rendered in {@link AlertBody} when a title is provided. */
  description?: React.ReactNode;
  /** Auto-dismiss timeout in milliseconds. Defaults to `4000`. */
  duration?: number;
  /** Callback invoked when the alert is dismissed. */
  onDismiss?: () => void;
  /** Fallback callback invoked when the alert closes. */
  onAutoClose?: () => void;
}

function pushToast(
  message: React.ReactNode,
  priority: PriorityColor,
  opts?: ToastOptions,
): string | number {
  const handlers = getAlertBusBridgeHandlers();
  if (!handlers) return opts?.id ?? "";

  const hasDescription =
    opts?.description !== undefined &&
    opts?.description !== null &&
    opts?.description !== "";
  return handlers.addAlert({
    id: opts?.id !== undefined ? String(opts.id) : undefined,
    priority,
    duration: opts?.duration ?? DEFAULT_TOAST_DURATION_MS,
    header: hasDescription ? message : undefined,
    body: hasDescription ? opts?.description : message,
    onClose: opts?.onDismiss ?? opts?.onAutoClose,
  });
}

/**
 * Imperative helper that dispatches notifications through the active {@link AlertBusProvider}.
 */
export const toast = Object.assign(
  (message: React.ReactNode, opts?: ToastOptions) =>
    pushToast(message, "low", opts),
  {
    success: (message: React.ReactNode, opts?: ToastOptions) =>
      pushToast(message, "low", opts),
    info: (message: React.ReactNode, opts?: ToastOptions) =>
      pushToast(message, "low", opts),
    warning: (message: React.ReactNode, opts?: ToastOptions) =>
      pushToast(message, "medium", opts),
    error: (message: React.ReactNode, opts?: ToastOptions) =>
      pushToast(message, "ultra", opts),
    loading: (message: React.ReactNode, opts?: ToastOptions) =>
      pushToast(message, "low", opts),
    dismiss: (id?: string | number) => {
      const handlers = getAlertBusBridgeHandlers();
      if (!handlers) return;
      if (id !== undefined) {
        handlers.removeAlert(String(id));
      } else {
        handlers.clearAlerts();
      }
    },
  },
);
