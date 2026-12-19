"use client";

import * as React from "react";
import { IconChevronDown } from "../../icons";

import { cn } from "../../lib/utils";
import { useSidebar } from "../../providers/sidebar-provider";
import type {
  SidebarConfig,
  SidebarNavItem,
  SidebarSection,
} from "../../providers/sidebar-provider";
import { Badge } from "../badge/badge";
import { Button } from "../button/button";
import { ButtonGroup } from "../button-group/button-group";
import { Collapsible } from "../collapsible/collapsible";
import { CollapsibleContent } from "../collapsible/collapsible-content";
import { CollapsibleTrigger } from "../collapsible/collapsible-trigger";
import { Dropdown } from "../dropdown/dropdown";
import { DropdownContent } from "../dropdown/dropdown-content";
import { DropdownItem } from "../dropdown/dropdown-item";
import { DropdownSub } from "../dropdown/dropdown-sub";
import { DropdownSubContent } from "../dropdown/dropdown-sub-content";
import { DropdownSubTrigger } from "../dropdown/dropdown-sub-trigger";
import { DropdownTrigger } from "../dropdown/dropdown-trigger";
import { SidebarGroup, SidebarGroupLabel } from "./sidebar-group";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./sidebar-menu";
import {
  formatSidebarBadge,
  hasActiveSidebarDescendant,
  isSidebarHrefActive,
} from "./sidebar-utils";

const MAX_NAV_DEPTH = 5;

/**
 * Props accepted by {@link SidebarNav}.
 */
export type SidebarNavProps = {
  /** Navigation sections (defaults to `sidebarConfig` from {@link SidebarProvider}). */
  config?: SidebarConfig;
  /** Current route pathname used to highlight active items. */
  pathname?: string;
  /** Optional navigation callback invoked when an item with `href` or `onClick` is selected. */
  onNavigate?: (item: SidebarNavItem) => void;
  /** Optional class names on the root container. */
  className?: string;
};

function renderHorizontalSubItems(
  items: SidebarNavItem[],
  pathname: string | undefined,
  onNavigate?: (item: SidebarNavItem) => void,
  depth = 2,
): React.ReactNode {
  return items.map((child, idx) => {
    const hasNested =
      depth < MAX_NAV_DEPTH &&
      child.children !== undefined &&
      child.children.length > 0;
    const active =
      child.isActive !== undefined
        ? child.isActive
        : isSidebarHrefActive(pathname, child.href);

    if (hasNested && child.children !== undefined) {
      return (
        <DropdownSub key={child.id ?? child.label ?? idx}>
          <DropdownSubTrigger
            className={cn(
              active && "font-semibold text-(--color-primary-vibrant)",
            )}
          >
            <span className="gap-2 flex items-center">
              {child.icon}
              <span>{child.label}</span>
            </span>
          </DropdownSubTrigger>
          <DropdownSubContent>
            {renderHorizontalSubItems(
              child.children,
              pathname,
              onNavigate,
              depth + 1,
            )}
          </DropdownSubContent>
        </DropdownSub>
      );
    }

    return (
      <DropdownItem
        key={child.id ?? child.label ?? idx}
        disabled={child.disabled}
        onClick={() => {
          child.onClick?.();
          onNavigate?.(child);
        }}
        className={cn(active && "font-semibold text-(--color-primary-vibrant)")}
      >
        <span className="gap-2 flex items-center">
          {child.icon}
          <span>{child.label}</span>
        </span>
      </DropdownItem>
    );
  });
}

function HorizontalSidebarNav({
  config,
  pathname,
  onNavigate,
  className,
}: Required<Pick<SidebarNavProps, "config">> &
  Omit<SidebarNavProps, "config">) {
  return (
    <nav
      data-slot="sidebar-nav-horizontal"
      className={cn(
        "min-w-0 gap-1.5 flex flex-1 [scrollbar-width:none] items-center overflow-x-auto",
        className,
      )}
    >
      {config
        .flatMap((section) => section.items)
        .map((item, idx) => {
          const badgeText = formatSidebarBadge(item.badge);
          const hasChildren =
            item.children !== undefined && item.children.length > 0;
          const active =
            item.isActive !== undefined
              ? item.isActive
              : isSidebarHrefActive(pathname, item.href) ||
                hasActiveSidebarDescendant(item, pathname);

          if (item.component !== undefined) {
            return (
              <React.Fragment key={item.id ?? item.label ?? idx}>
                {item.component}
              </React.Fragment>
            );
          }

          if (hasChildren && item.children !== undefined) {
            return (
              <Dropdown key={item.id ?? item.label ?? idx}>
                <DropdownTrigger
                  size="s"
                  variant={active ? "primary" : "ghost"}
                  startIcon={item.icon}
                  endIcon={<IconChevronDown className="size-3.5" />}
                >
                  <span>{item.label}</span>
                  {badgeText !== null ? (
                    <Badge size="xs" variant="secondary">
                      {badgeText}
                    </Badge>
                  ) : null}
                </DropdownTrigger>
                <DropdownContent align="start">
                  {renderHorizontalSubItems(
                    item.children,
                    pathname,
                    onNavigate,
                  )}
                </DropdownContent>
              </Dropdown>
            );
          }

          return (
            <Button
              key={item.id ?? item.label ?? idx}
              href={item.href}
              size="s"
              variant={active ? "primary" : "ghost"}
              disabled={item.disabled}
              startIcon={item.icon}
              onClick={() => {
                item.onClick?.();
                onNavigate?.(item);
              }}
            >
              <span>{item.label}</span>
              {badgeText !== null ? (
                <Badge size="xs" variant="secondary">
                  {badgeText}
                </Badge>
              ) : null}
            </Button>
          );
        })}
    </nav>
  );
}

function VerticalSidebarExpandableItem({
  item,
  active,
  badgeText,
  open,
  setOpen,
  handleSelect,
  pathname,
  onNavigate,
  depth,
}: {
  item: SidebarNavItem;
  active: boolean;
  badgeText: string | null;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleSelect: () => void;
  pathname?: string;
  onNavigate?: (item: SidebarNavItem) => void;
  depth: number;
}) {
  return (
    <SidebarMenuItem>
      <Collapsible open={open} onOpenChange={setOpen}>
        <ButtonGroup
          size="m"
          attached
          className={cn(
            "w-full rounded-(--radius-md)",
            active &&
              "bg-[color-mix(in_srgb,var(--color-primary-vibrant)_14%,transparent)] text-(--color-primary-vibrant)",
          )}
        >
          <Button
            href={item.href}
            variant="ghost"
            disabled={item.disabled}
            startIcon={item.icon}
            onClick={
              item.href !== undefined
                ? handleSelect
                : () => setOpen((prev) => !prev)
            }
            className={cn(
              "h-9 min-w-0 gap-2.5 px-2.5 text-sm flex-1 justify-start",
              active
                ? "font-semibold text-(--color-primary-vibrant) hover:bg-transparent hover:text-(--color-primary-vibrant)"
                : "text-(--foreground)/80 hover:text-(--foreground)",
            )}
          >
            <span className="truncate">{item.label}</span>
            {badgeText !== null ? (
              <Badge size="xs" variant="secondary" className="ms-auto">
                {badgeText}
              </Badge>
            ) : null}
          </Button>
          <CollapsibleTrigger
            aria-label={`Toggle ${item.label}`}
            className={cn(
              "h-9 w-9 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-e-(--radius-md)",
              active
                ? "text-(--color-primary-vibrant) hover:bg-[color-mix(in_srgb,var(--color-primary-vibrant)_10%,transparent)]"
                : "text-(--color-grey-vibrant) hover:bg-(--accent) hover:text-(--foreground)",
            )}
          >
            <IconChevronDown
              className={cn(
                "size-3.5 transition-transform duration-150",
                open && "rotate-180",
              )}
            />
          </CollapsibleTrigger>
        </ButtonGroup>
        <CollapsibleContent>
          <ul className="ms-3 mt-1 gap-0.5 ps-2.5 flex flex-col border-s border-(--border)">
            {item.children?.map((child, idx) => (
              <VerticalSidebarItem
                key={child.id ?? child.label ?? idx}
                item={child}
                pathname={pathname}
                onNavigate={onNavigate}
                depth={depth + 1}
              />
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  );
}

function VerticalSidebarItem({
  item,
  pathname,
  onNavigate,
  depth = 1,
}: {
  item: SidebarNavItem;
  pathname?: string;
  onNavigate?: (item: SidebarNavItem) => void;
  depth?: number;
}) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;
  const hasChildren =
    depth < MAX_NAV_DEPTH &&
    item.children !== undefined &&
    item.children.length > 0;
  const childActive =
    hasChildren && hasActiveSidebarDescendant(item, pathname, depth + 1);
  const directActive =
    item.isActive !== undefined
      ? item.isActive
      : isSidebarHrefActive(pathname, item.href);
  const active = directActive || childActive;
  const [open, setOpen] = React.useState(childActive);
  const badgeText = formatSidebarBadge(item.badge);

  if (item.component !== undefined) {
    return <SidebarMenuItem>{item.component}</SidebarMenuItem>;
  }

  const handleSelect = () => {
    item.onClick?.();
    onNavigate?.(item);
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  if (hasChildren && item.children !== undefined && !isCollapsed) {
    return (
      <VerticalSidebarExpandableItem
        item={item}
        active={active}
        badgeText={badgeText}
        open={open}
        setOpen={setOpen}
        handleSelect={handleSelect}
        pathname={pathname}
        onNavigate={onNavigate}
        depth={depth}
      />
    );
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        href={item.href}
        isActive={active}
        disabled={item.disabled}
        tooltip={item.label}
        onClick={handleSelect}
      >
        {item.icon}
        {!isCollapsed ? (
          <>
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {badgeText !== null ? (
              <Badge size="xs" variant="outline">
                {badgeText}
              </Badge>
            ) : null}
          </>
        ) : null}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function VerticalSidebarSection({
  section,
  pathname,
  onNavigate,
}: {
  section: SidebarSection;
  pathname?: string;
  onNavigate?: (item: SidebarNavItem) => void;
}) {
  const { state, isMobile } = useSidebar();
  const [expanded, setExpanded] = React.useState(
    section.defaultExpanded ?? true,
  );
  const isCollapsed = state === "collapsed" && !isMobile;
  const badgeText = formatSidebarBadge(section.badge);

  return (
    <SidebarGroup>
      {section.label !== undefined && !isCollapsed ? (
        <SidebarGroupLabel>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="min-w-0 gap-1.5 flex flex-1 cursor-pointer items-center text-start outline-none hover:text-(--foreground)"
          >
            <span className="truncate">{section.label}</span>
            {badgeText !== null ? (
              <Badge size="xs" variant="secondary">
                {badgeText}
              </Badge>
            ) : null}
          </button>
          <div className="gap-1 flex items-center">
            {section.actions}
            <button
              type="button"
              aria-label={`Toggle ${section.label}`}
              onClick={() => setExpanded((prev) => !prev)}
              className="rounded p-0.5 cursor-pointer hover:text-(--foreground)"
            >
              <IconChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-150",
                  !expanded && "-rotate-90",
                )}
              />
            </button>
          </div>
        </SidebarGroupLabel>
      ) : null}

      {expanded || isCollapsed ? (
        <SidebarMenu>
          {section.items.map((item, idx) => (
            <VerticalSidebarItem
              key={item.id ?? item.label ?? idx}
              item={item}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </SidebarMenu>
      ) : null}
    </SidebarGroup>
  );
}

/**
 * Config-driven navigation renderer for {@link Sidebar}, adapting automatically between vertical collapsible groups and horizontal dropdown menus.
 */
export function SidebarNav({
  config,
  pathname,
  onNavigate,
  className,
}: SidebarNavProps) {
  const { sidebarConfig, position, isMobile } = useSidebar();
  const activeConfig = config ?? sidebarConfig;
  const isHorizontal =
    !isMobile && (position === "top" || position === "bottom");

  if (isHorizontal) {
    return (
      <HorizontalSidebarNav
        config={activeConfig}
        pathname={pathname}
        onNavigate={onNavigate}
        className={className}
      />
    );
  }

  return (
    <nav
      data-slot="sidebar-nav"
      className={cn("gap-1 flex flex-col", className)}
    >
      {activeConfig.map((section, idx) => (
        <VerticalSidebarSection
          key={section.id ?? section.label ?? idx}
          section={section}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}
