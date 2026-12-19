"use client";

import * as React from "react";
import { IconX } from "../../icons";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { useDeviceType } from "../../hooks/use-device-type";
import { Alert } from "../alert/alert";
import { AlertBody } from "../alert/alert-body";
import { AlertBusContext, sortAlertBusItems } from "./alert-bus-context";
import type { AlertBusPosition, AlertBusRecord } from "./alert-bus-context";
import { AlertControls } from "../alert/alert-controls";
import { AlertHeader } from "../alert/alert-header";
import { AlertIcon } from "../alert/alert-icon";
import { Button } from "../button/button";
import { ScrollContainer } from "../scroll-container/scroll-container";

const DEFAULT_MAX_VISIBLE = 3;
const HOVER_LEAVE_DELAY_MS = 120;

const STACK_LAYER_CLASSES = [
  "relative z-30 translate-y-0 ps-0 opacity-100",
  "pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-3 ps-3 opacity-95",
  "pointer-events-none absolute inset-x-0 bottom-0 z-10 translate-y-6 ps-6 opacity-85",
] as const;

const STACK_HIDDEN_CLASS =
  "pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-6 ps-8 opacity-0";

/**
 * Class-variance-authority definition for {@link AlertBus} positioning and layout.
 */
export const alertBusVariants = cva(
  "max-w-xs gap-2 pointer-events-none z-50 flex w-full flex-col",
  {
    variants: {
      position: {
        "top-left": "top-4 start-4 items-start",
        "top-center": "top-4 left-1/2 -translate-x-1/2 items-center",
        "top-right": "top-4 end-4 items-end",
        "middle-left": "start-4 top-1/2 -translate-y-1/2 items-start",
        "middle-center":
          "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center",
        "middle-right": "end-4 top-1/2 -translate-y-1/2 items-end",
        "bottom-left": "bottom-4 start-4 items-start",
        "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
        "bottom-right": "bottom-4 end-4 items-end",
      },
      contained: {
        true: "absolute",
        false: "fixed",
      },
    },
    defaultVariants: {
      position: "top-right",
      contained: false,
    },
  },
);

/**
 * Props for {@link AlertBus}.
 */
export interface AlertBusProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertBusVariants> {
  /**
   * Anchor position on screen (or inside a `relative` parent when `contained` is `true`).
   * Defaults to `"top-right"`.
   */
  position?: AlertBusPosition;
  /**
   * Positions the bus inside its nearest `relative` parent (`absolute`) instead of the viewport (`fixed`).
   * Defaults to `false`.
   */
  contained?: boolean;
  /**
   * Maximum number of alerts visible at once when expanded/scrollable.
   * When total alerts exceed this limit, a "Close all" button is displayed on hover.
   * Defaults to `3`.
   */
  maxVisible?: number;
  /** Controls whether the expanded scroll container displays a scrollbar. Defaults to `false`. */
  scrollbar?: boolean;
  /** Optional controlled list of alerts (overrides {@link AlertBusContext} when provided). */
  alerts?: AlertBusRecord[];
  /** Optional dismiss handler used alongside controlled `alerts`. */
  onDismissAlert?: (id: string) => void;
  /** Optional clear-all handler used alongside controlled `alerts`. */
  onClearAll?: () => void;
  /** Ref forwarded to the container `<div>` element. */
  ref?: React.Ref<HTMLDivElement>;
}

function renderBusAlert(
  item: AlertBusRecord,
  onDismiss: (record: AlertBusRecord) => void,
) {
  return (
    <Alert
      priority={item.priority}
      duration={item.duration}
      closable={item.closable}
      onClose={() => onDismiss(item)}
    >
      {item.icon !== false ? <AlertIcon>{item.icon}</AlertIcon> : null}
      <div className="min-w-0 space-y-0.5 flex-1">
        {item.header !== undefined ? (
          <AlertHeader>{item.header}</AlertHeader>
        ) : null}
        {item.body !== undefined ? <AlertBody>{item.body}</AlertBody> : null}
        {item.controls !== undefined ? (
          <AlertControls>{item.controls}</AlertControls>
        ) : null}
      </div>
    </Alert>
  );
}

function CloseAllAlertsButton({
  visible,
  count,
  onClearAll,
}: {
  visible: boolean;
  count: number;
  onClearAll: () => void;
}) {
  return (
    <div
      className={cn(
        "ease-out grid w-full transition-[grid-template-rows,opacity] duration-300",
        visible
          ? "pointer-events-auto grid-rows-[1fr] opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="pt-1 flex justify-end overflow-hidden">
        <Button
          size="xs"
          variant="outline"
          effect="frost"
          startIcon={<IconX />}
          onClick={onClearAll}
        >
          Close all ({count})
        </Button>
      </div>
    </div>
  );
}

function useHoverExpand(
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>,
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>,
) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const leaveTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsExpanded(true);
    onMouseEnter?.(e);
  };

  const handleMouseLeave: React.MouseEventHandler<HTMLDivElement> = (e) => {
    leaveTimerRef.current = window.setTimeout(() => {
      setIsExpanded(false);
      leaveTimerRef.current = null;
    }, HOVER_LEAVE_DELAY_MS);
    onMouseLeave?.(e);
  };

  const resetExpanded = React.useCallback(() => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsExpanded(false);
  }, []);

  return { isExpanded, handleMouseEnter, handleMouseLeave, resetExpanded };
}

/**
 * Collects and renders queued {@link Alert} items sorted by priority (higher on top),
 * preserving insertion order for alerts with equal priority.
 * Displays alerts as a compact stack with the highest-priority alert on top,
 * smoothly expanding into a scrollable {@link ScrollContainer} (up to `maxVisible` at once) on hover.
 *
 * @example
 * ```tsx
 * <AlertBusProvider>
 *   <App />
 *   <AlertBus position="bottom-right" />
 * </AlertBusProvider>
 * ```
 */
export function AlertBus({
  className,
  position = "top-right",
  contained = false,
  maxVisible = DEFAULT_MAX_VISIBLE,
  scrollbar = false,
  alerts: alertsProp,
  onDismissAlert,
  onClearAll,
  onMouseEnter,
  onMouseLeave,
  ref,
  ...props
}: AlertBusProps) {
  const ctx = React.useContext(AlertBusContext);
  const deviceType = useDeviceType();
  const resolvedPosition: AlertBusPosition =
    deviceType === "phone" ? "top-center" : position;
  const { isExpanded, handleMouseEnter, handleMouseLeave, resetExpanded } =
    useHoverExpand(onMouseEnter, onMouseLeave);

  const sortedAlerts = React.useMemo(() => {
    return alertsProp ? sortAlertBusItems(alertsProp) : (ctx?.alerts ?? []);
  }, [alertsProp, ctx?.alerts]);

  React.useEffect(() => {
    if (sortedAlerts.length === 0) {
      resetExpanded();
    }
  }, [sortedAlerts.length, resetExpanded]);

  if (sortedAlerts.length === 0) {
    return null;
  }

  const handleDismiss = (item: AlertBusRecord) => {
    ctx?.removeAlert(item.id);
    onDismissAlert?.(item.id);
    item.onClose?.();
  };

  const handleClearAll = () => {
    resetExpanded();
    ctx?.clearAlerts();
    onClearAll?.();
  };

  const showCloseAll = isExpanded && sortedAlerts.length > maxVisible;
  const stackBottomMargin =
    !isExpanded && sortedAlerts.length > 2
      ? "mb-6"
      : !isExpanded && sortedAlerts.length === 2
        ? "mb-3"
        : "";

  return (
    <div
      ref={ref}
      data-slot="alert-bus"
      data-position={resolvedPosition}
      data-expanded={isExpanded}
      className={cn(
        alertBusVariants({ position: resolvedPosition, contained }),
        className,
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <ScrollContainer
        limit={maxVisible}
        disabled={!isExpanded}
        scrollbar={scrollbar}
        className={cn(
          "ease-out pointer-events-auto transition-[margin,max-height] duration-300",
          stackBottomMargin,
        )}
        contentClassName={cn(
          "gap-2 ease-out relative transition-[gap] duration-300",
          !isExpanded && "gap-0",
        )}
      >
        {sortedAlerts.map((item, index) => (
          <div
            key={item.id}
            className={cn(
              "alert-enter ease-out w-full shrink-0 snap-start transition-[transform,opacity,padding] duration-300",
              isExpanded
                ? "translate-y-0 ps-0 relative z-10 opacity-100"
                : (STACK_LAYER_CLASSES[index] ?? STACK_HIDDEN_CLASS),
            )}
          >
            {renderBusAlert(item, handleDismiss)}
          </div>
        ))}
      </ScrollContainer>

      <CloseAllAlertsButton
        visible={showCloseAll}
        count={sortedAlerts.length}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
