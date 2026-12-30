"use client"

import * as React from "react"
import type { Layout } from "react-resizable-panels"
import { IconArrowLeft } from "../../icons"
import { cn } from "../../lib/utils"
import { Button } from "../button/button"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../resizable/resizable"

const MOBILE_MEDIA_QUERY = "(max-width: 767px)"
const DEFAULT_MASTER_PERCENT = 32
const DEFAULT_MIN_PERCENT = 20
const DEFAULT_MAX_PERCENT = 55
const MASTER_PANEL_ID = "dual-pane-master"
const DETAIL_PANEL_ID = "dual-pane-detail"

/**
 * Props accepted by {@link DualPaneLayout}.
 * Generic, domain-agnostic full-viewport master-detail split layout
 * suitable for password vaults, mail clients, ticket queues, and readers.
 */
export interface DualPaneLayoutProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Optional full-width toolbar rendered above the split panes. */
  toolbar?: React.ReactNode
  /** Master / list pane content. */
  master: React.ReactNode
  /** Detail / content pane content shown when an item is active. */
  detail: React.ReactNode
  /** Optional empty state rendered in the detail pane when `hasSelection` is `false`. */
  emptyState?: React.ReactNode
  /** Whether a detail item is currently selected. Drives mobile single-pane switching and empty state rendering. */
  hasSelection: boolean
  /** Callback invoked when the user activates Back on mobile (`< 768px`). */
  onBack?: () => void
  /** Accessible label for the mobile Back button. Defaults to `"Back to list"`. */
  backLabel?: string
  /** Optional accessible title rendered next to the mobile Back button. */
  mobileDetailTitle?: React.ReactNode
  /** localStorage key used to persist desktop split ratio. */
  storageKey?: string
  /** Default desktop width percentage for the master pane. Defaults to `32`. */
  masterDefaultSize?: number
  /** Minimum desktop width percentage for the master pane. Defaults to `20`. */
  masterMinSize?: number
  /** Maximum desktop width percentage for the master pane. Defaults to `55`. */
  masterMaxSize?: number
  /** Accessible label for the resizable splitter handle. Defaults to `"Resize panes"`. */
  resizeLabel?: string
  /** Optional className for the master pane container. */
  masterClassName?: string
  /** Optional className for the detail pane container. */
  detailClassName?: string
  /** Hide the default mobile back header so the detail view can render its own merged header. */
  hideMobileHeader?: boolean
  /** Ref to the element that should receive focus when navigating Back from mobile detail view. */
  returnFocusRef?: React.RefObject<HTMLElement | null>
}

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const mq = window.matchMedia(MOBILE_MEDIA_QUERY)
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return isMobile
}

function readPersistedLayout(storageKey: string | undefined, masterDefault: number, min: number, max: number): Layout | undefined {
  if (!storageKey || typeof window === "undefined") return undefined
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) return undefined
    const parsed = Number(raw)
    if (!Number.isFinite(parsed)) return undefined
    const clamped = Math.min(max, Math.max(min, parsed))
    return {
      [MASTER_PANEL_ID]: clamped,
      [DETAIL_PANEL_ID]: Math.max(0, 100 - clamped),
    }
  } catch {
    return {
      [MASTER_PANEL_ID]: masterDefault,
      [DETAIL_PANEL_ID]: 100 - masterDefault,
    }
  }
}

export function DualPaneLayout({
  toolbar,
  master,
  detail,
  emptyState,
  hasSelection,
  onBack,
  backLabel = "Back to list",
  mobileDetailTitle,
  storageKey,
  masterDefaultSize = DEFAULT_MASTER_PERCENT,
  masterMinSize = DEFAULT_MIN_PERCENT,
  masterMaxSize = DEFAULT_MAX_PERCENT,
  resizeLabel = "Resize panes",
  masterClassName,
  detailClassName,
  hideMobileHeader = false,
  returnFocusRef,
  className,
  ...props
}: DualPaneLayoutProps) {
  const isMobile = useIsMobileViewport()
  const detailHeadingRef = React.useRef<HTMLDivElement>(null)
  const hadSelectionRef = React.useRef(hasSelection)

  const [initialLayout, setInitialLayout] = React.useState<Layout | undefined>(() => undefined)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    const loaded = readPersistedLayout(storageKey, masterDefaultSize, masterMinSize, masterMaxSize)
    if (loaded) setInitialLayout(loaded)
    setHydrated(true)
  }, [storageKey, masterDefaultSize, masterMinSize, masterMaxSize])

  React.useEffect(() => {
    if (!isMobile) {
      hadSelectionRef.current = hasSelection
      return
    }
    if (hasSelection && !hadSelectionRef.current) {
      detailHeadingRef.current?.focus()
    } else if (!hasSelection && hadSelectionRef.current) {
      returnFocusRef?.current?.focus()
    }
    hadSelectionRef.current = hasSelection
  }, [hasSelection, isMobile, returnFocusRef])

  const handleLayoutChanged = React.useCallback(
    (layout: Layout) => {
      if (!storageKey || typeof window === "undefined") return
      const masterSize = layout[MASTER_PANEL_ID]
      if (typeof masterSize === "number" && Number.isFinite(masterSize)) {
        try {
          window.localStorage.setItem(storageKey, String(Math.round(masterSize * 10) / 10))
        } catch {
          // Ignore quota or privacy mode errors
        }
      }
    },
    [storageKey]
  )

  const handleBack = React.useCallback(() => {
    onBack?.()
    requestAnimationFrame(() => {
      returnFocusRef?.current?.focus()
    })
  }, [onBack, returnFocusRef])

  const activeDetail = hasSelection ? detail : (emptyState ?? null)

  return (
    <div data-slot="dual-pane-layout" className={cn("min-h-0 flex h-full w-full flex-1 flex-col overflow-hidden bg-background text-foreground", className)} {...props}>
      {toolbar && (
        <div data-slot="dual-pane-toolbar" className="shrink-0 border-b border-border bg-background">
          {toolbar}
        </div>
      )}

      {isMobile ? (
        <div className="min-h-0 flex w-full flex-1 flex-col overflow-hidden">
          {hasSelection ? (
            <div data-slot="dual-pane-detail" className={cn("min-h-0 flex w-full flex-1 flex-col overflow-hidden", detailClassName)}>
              {!hideMobileHeader && (
                <div ref={detailHeadingRef} tabIndex={-1} className="gap-2 px-3 py-2 flex shrink-0 items-center border-b border-border outline-none">
                  <Button type="button" variant="ghost" size="s" onClick={handleBack} aria-label={backLabel}>
                    <IconArrowLeft className="size-4" aria-hidden="true" />
                    <span>{backLabel}</span>
                  </Button>
                  {mobileDetailTitle && <div className="min-w-0 text-sm font-medium flex-1 truncate">{mobileDetailTitle}</div>}
                </div>
              )}
              <div className="min-h-0 flex-1 overflow-y-auto">{activeDetail}</div>
            </div>
          ) : (
            <div data-slot="dual-pane-master" className={cn("min-h-0 flex w-full flex-1 flex-col overflow-y-auto", masterClassName)}>
              {master}
            </div>
          )}
        </div>
      ) : (
        <ResizablePanelGroup key={hydrated ? "hydrated" : "ssr"} orientation="horizontal" defaultLayout={initialLayout} onLayoutChanged={handleLayoutChanged} className="min-h-0 w-full flex-1 overflow-hidden">
          <ResizablePanel id={MASTER_PANEL_ID} defaultSize={`${masterDefaultSize}%`} minSize={`${masterMinSize}%`} maxSize={`${masterMaxSize}%`} className={cn("min-h-0 min-w-0 flex flex-col overflow-hidden bg-background", masterClassName)}>
            <div data-slot="dual-pane-master" className="min-h-0 flex flex-1 flex-col overflow-y-auto">
              {master}
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle aria-label={resizeLabel} />

          <ResizablePanel id={DETAIL_PANEL_ID} defaultSize={`${100 - masterDefaultSize}%`} minSize={`${Math.max(25, 100 - masterMaxSize)}%`} className={cn("min-h-0 min-w-0 flex flex-col overflow-hidden bg-background", detailClassName)}>
            <div data-slot="dual-pane-detail" className="min-h-0 flex flex-1 flex-col overflow-y-auto">
              {activeDetail}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      )}
    </div>
  )
}
