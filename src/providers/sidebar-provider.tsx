"use client";

import * as React from "react";

/**
 * Placement of the {@link Sidebar} within the application shell.
 */
export type SidebarPosition = "left" | "right" | "top" | "bottom";

/**
 * Visual container style for {@link Sidebar}.
 */
export type SidebarVariant = "sidebar" | "floating" | "inset";

/**
 * Collapse behavior for {@link Sidebar} on desktop viewports.
 */
export type SidebarCollapsible = "offcanvas" | "icon" | "none";

/**
 * Badge value displayed next to a sidebar item or section.
 */
export type SidebarBadge = string | number;

/**
 * Navigation item entry consumed by {@link SidebarProvider} and {@link SidebarNav}.
 */
export type SidebarNavItem = {
  /** Optional unique identifier. */
  id?: string;
  /** Visible item label. */
  label: string;
  /** Target URL navigated to when clicked. */
  href?: string;
  /** Optional leading icon element. */
  icon?: React.ReactNode;
  /** Optional trailing badge text or count. */
  badge?: SidebarBadge;
  /** Explicit active override. */
  isActive?: boolean;
  /** Disables interaction when true. */
  disabled?: boolean;
  /** Optional click handler invoked on selection. */
  onClick?: () => void;
  /** Nested child navigation items. */
  children?: SidebarNavItem[];
  /** Custom JSX element replacing the default item button. */
  component?: React.ReactNode;
};

/**
 * Section grouping multiple {@link SidebarNavItem} entries.
 */
export type SidebarSection = {
  /** Optional unique section key. */
  id?: string;
  /** Optional section heading label. */
  label?: string;
  /** Optional badge rendered beside the section heading. */
  badge?: SidebarBadge;
  /** Optional trailing action nodes rendered in the section header. */
  actions?: React.ReactNode;
  /** Initial expanded state. Defaults to `true`. */
  defaultExpanded?: boolean;
  /** Ordered items within the section. */
  items: SidebarNavItem[];
};

/**
 * Complete sidebar navigation tree.
 */
export type SidebarConfig = SidebarSection[];

/**
 * Context value exposed by {@link SidebarProvider}.
 */
export type SidebarContextValue = {
  /** Expanded/collapsed visual state on desktop. */
  state: "expanded" | "collapsed";
  /** Whether the desktop sidebar is expanded. */
  open: boolean;
  /** Updates the desktop open state. */
  setOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  /** Whether the mobile sheet drawer is open. */
  openMobile: boolean;
  /** Updates the mobile sheet drawer open state. */
  setOpenMobile: (open: boolean) => void;
  /** Whether the current viewport is below the mobile breakpoint. */
  isMobile: boolean;
  /** Toggles mobile drawer on small viewports or desktop open state on larger viewports. */
  toggleSidebar: () => void;
  /** Active edge placement (`left`, `right`, `top`, `bottom`). */
  position: SidebarPosition;
  /** Updates the sidebar placement and persists it when `storageKey` is set. */
  setPosition: (position: SidebarPosition) => void;
  /** Current programmatic navigation config. */
  sidebarConfig: SidebarConfig;
  /** Replaces or updates the programmatic navigation config. */
  setSidebarConfig: React.Dispatch<React.SetStateAction<SidebarConfig>>;
  /** Finds a section by `id` or `label`. */
  getSection: (sectionKey: string) => SidebarSection | undefined;
  /** Finds an item within a section by `id` or `label`. */
  getItem: (sectionKey: string, itemKey: string) => SidebarNavItem | undefined;
  /** Inserts a section at an optional index. */
  insertSection: (section: SidebarSection, index?: number) => void;
  /** Inserts an item into a section at an optional index. */
  insertItem: (
    sectionKey: string,
    item: SidebarNavItem,
    index?: number,
  ) => void;
  /** Removes a section by `id` or `label`. */
  removeSection: (sectionKey: string) => void;
  /** Removes an item from a section by `id` or `label`. */
  removeItem: (sectionKey: string, itemKey: string) => void;
  /** Updates an item's badge in place. */
  updateBadge: (
    sectionKey: string,
    itemKey: string,
    badge: SidebarBadge | undefined,
  ) => void;
};

const DEFAULT_MOBILE_BREAKPOINT = 768;
const VALID_POSITIONS: SidebarPosition[] = ["left", "right", "top", "bottom"];

export const SidebarContext = React.createContext<SidebarContextValue | null>(
  null,
);

/**
 * Returns the nearest {@link SidebarContextValue}, throwing if called outside a {@link SidebarProvider}.
 */
export function useSidebar(): SidebarContextValue {
  const ctx = React.useContext(SidebarContext);
  if (ctx === null) {
    throw new Error("useSidebar must be used within a <SidebarProvider />");
  }
  return ctx;
}

/**
 * Props accepted by {@link SidebarProvider}.
 */
export type SidebarProviderProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Controlled desktop expanded state. */
  open?: boolean;
  /** Initial uncontrolled desktop expanded state. Defaults to `true`. */
  defaultOpen?: boolean;
  /** Callback invoked when desktop expanded state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Controlled placement edge. */
  position?: SidebarPosition;
  /** Initial uncontrolled placement edge. Defaults to `"left"`. */
  defaultPosition?: SidebarPosition;
  /** Callback invoked when placement edge changes. */
  onPositionChange?: (position: SidebarPosition) => void;
  /** Optional `localStorage` key for persisting sidebar placement. */
  storageKey?: string;
  /** Initial navigation sections managed via context helpers. */
  initialConfig?: SidebarConfig;
  /** Viewport width threshold (px) below which mobile drawer mode activates. Defaults to `768`. */
  mobileBreakpoint?: number;
  /** Keyboard shortcut letter paired with Ctrl/Cmd to toggle the sidebar. Defaults to `"b"`. */
  keyboardShortcut?: string;
};

function useSidebarViewport(mobileBreakpoint: number) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const query = `(max-width: ${mobileBreakpoint - 1}px)`;
    const mql = window.matchMedia(query);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [mobileBreakpoint]);

  return isMobile;
}

function useSidebarConfigActions(
  sidebarConfig: SidebarConfig,
  setSidebarConfig: React.Dispatch<React.SetStateAction<SidebarConfig>>,
) {
  const matchesSection = React.useCallback(
    (s: SidebarSection, key: string) => s.id === key || s.label === key,
    [],
  );
  const matchesItem = React.useCallback(
    (i: SidebarNavItem, key: string) => i.id === key || i.label === key,
    [],
  );

  const getSection = React.useCallback(
    (key: string) => sidebarConfig.find((s) => matchesSection(s, key)),
    [sidebarConfig, matchesSection],
  );

  const getItem = React.useCallback(
    (sectionKey: string, itemKey: string) =>
      getSection(sectionKey)?.items.find((i) => matchesItem(i, itemKey)),
    [getSection, matchesItem],
  );

  const insertSection = React.useCallback(
    (section: SidebarSection, index?: number) => {
      setSidebarConfig((prev) => {
        const next = [...prev];
        if (index !== undefined && index >= 0 && index <= next.length) {
          next.splice(index, 0, section);
        } else {
          next.push(section);
        }
        return next;
      });
    },
    [setSidebarConfig],
  );

  const insertItem = React.useCallback(
    (sectionKey: string, item: SidebarNavItem, index?: number) => {
      setSidebarConfig((prev) =>
        prev.map((sec) => {
          if (!matchesSection(sec, sectionKey)) return sec;
          const items = [...sec.items];
          if (index !== undefined && index >= 0 && index <= items.length) {
            items.splice(index, 0, item);
          } else {
            items.push(item);
          }
          return { ...sec, items };
        }),
      );
    },
    [setSidebarConfig, matchesSection],
  );

  const removeSection = React.useCallback(
    (key: string) =>
      setSidebarConfig((prev) => prev.filter((s) => !matchesSection(s, key))),
    [setSidebarConfig, matchesSection],
  );

  const removeItem = React.useCallback(
    (sectionKey: string, itemKey: string) =>
      setSidebarConfig((prev) =>
        prev.map((s) =>
          matchesSection(s, sectionKey)
            ? { ...s, items: s.items.filter((i) => !matchesItem(i, itemKey)) }
            : s,
        ),
      ),
    [setSidebarConfig, matchesSection, matchesItem],
  );

  const updateBadge = React.useCallback(
    (sectionKey: string, itemKey: string, badge: SidebarBadge | undefined) =>
      setSidebarConfig((prev) =>
        prev.map((s) =>
          matchesSection(s, sectionKey)
            ? {
                ...s,
                items: s.items.map((i) =>
                  matchesItem(i, itemKey) ? { ...i, badge } : i,
                ),
              }
            : s,
        ),
      ),
    [setSidebarConfig, matchesSection, matchesItem],
  );

  return {
    getSection,
    getItem,
    insertSection,
    insertItem,
    removeSection,
    removeItem,
    updateBadge,
  };
}

function useSidebarShortcut(
  keyboardShortcut: string,
  toggleSidebar: () => void,
) {
  React.useEffect(() => {
    if (keyboardShortcut === "") {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === keyboardShortcut.toLowerCase() &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [keyboardShortcut, toggleSidebar]);
}

function useSidebarPositionState(
  controlledPosition: SidebarPosition | undefined,
  defaultPosition: SidebarPosition,
  storageKey: string | undefined,
  onPositionChange: ((position: SidebarPosition) => void) | undefined,
) {
  const [uncontrolledPosition, setUncontrolledPosition] =
    React.useState<SidebarPosition>(defaultPosition);
  const position =
    controlledPosition !== undefined
      ? controlledPosition
      : uncontrolledPosition;

  React.useEffect(() => {
    if (storageKey === undefined || controlledPosition !== undefined) {
      return;
    }
    try {
      const saved = window.localStorage.getItem(
        storageKey,
      ) as SidebarPosition | null;
      if (saved !== null && VALID_POSITIONS.includes(saved)) {
        setUncontrolledPosition(saved);
      }
    } catch {
      // Ignore storage access restrictions.
    }
  }, [storageKey, controlledPosition]);

  const setPosition = React.useCallback(
    (next: SidebarPosition) => {
      if (controlledPosition === undefined) {
        setUncontrolledPosition(next);
      }
      if (storageKey !== undefined) {
        try {
          window.localStorage.setItem(storageKey, next);
        } catch {
          // Ignore storage errors.
        }
      }
      onPositionChange?.(next);
    },
    [controlledPosition, storageKey, onPositionChange],
  );

  return { position, setPosition };
}

/**
 * State and navigation-config provider for {@link Sidebar}, {@link SidebarNav}, {@link SidebarTrigger}, and {@link SidebarInset}.
 */
export function SidebarProvider({
  children,
  className,
  open: controlledOpen,
  defaultOpen = true,
  onOpenChange,
  position: controlledPosition,
  defaultPosition = "left",
  onPositionChange,
  storageKey,
  initialConfig = [],
  mobileBreakpoint = DEFAULT_MOBILE_BREAKPOINT,
  keyboardShortcut = "b",
  ...props
}: SidebarProviderProps) {
  const isMobile = useSidebarViewport(mobileBreakpoint);
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const [openMobile, setOpenMobile] = React.useState(false);
  const [sidebarConfig, setSidebarConfig] =
    React.useState<SidebarConfig>(initialConfig);

  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const { position, setPosition } = useSidebarPositionState(
    controlledPosition,
    defaultPosition,
    storageKey,
    onPositionChange,
  );

  const setOpen = React.useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      const next = typeof value === "function" ? value(open) : value;
      if (controlledOpen === undefined) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [open, controlledOpen, onOpenChange],
  );

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) {
      setOpenMobile((prev) => !prev);
      return;
    }
    setOpen((prev) => !prev);
  }, [isMobile, setOpen]);

  useSidebarShortcut(keyboardShortcut, toggleSidebar);

  const configActions = useSidebarConfigActions(
    sidebarConfig,
    setSidebarConfig,
  );
  const state: "expanded" | "collapsed" = open ? "expanded" : "collapsed";

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      state,
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
      position,
      setPosition,
      sidebarConfig,
      setSidebarConfig,
      ...configActions,
    }),
    [
      state,
      open,
      setOpen,
      openMobile,
      isMobile,
      toggleSidebar,
      position,
      setPosition,
      sidebarConfig,
      configActions,
    ],
  );

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        data-state={state}
        data-position={position}
        className={`group/sidebar-wrapper flex min-h-full w-full ${position === "top" || position === "bottom" ? "flex-col" : "flex-row"} ${className ?? ""}`}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}
