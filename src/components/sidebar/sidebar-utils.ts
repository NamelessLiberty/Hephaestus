import type {
  SidebarBadge,
  SidebarNavItem,
} from "../../providers/sidebar-provider";

const MAX_NAV_DEPTH = 5;
const BADGE_COMPACT_THRESHOLD = 99;

/**
 * Formats a numeric or string sidebar badge cleanly (compacting large counts to `99+`).
 */
export function formatSidebarBadge(
  badge: SidebarBadge | undefined,
): string | null {
  if (badge === undefined || badge === "") {
    return null;
  }
  if (typeof badge === "number") {
    return badge > BADGE_COMPACT_THRESHOLD
      ? `${BADGE_COMPACT_THRESHOLD}+`
      : String(badge);
  }
  const numeric = Number(badge);
  if (!Number.isNaN(numeric) && badge.trim() !== "") {
    return numeric > BADGE_COMPACT_THRESHOLD
      ? `${BADGE_COMPACT_THRESHOLD}+`
      : String(numeric);
  }
  return badge;
}

/**
 * Determines whether a sidebar item `href` matches the current `pathname`.
 */
export function isSidebarHrefActive(
  pathname: string | undefined,
  href: string | undefined,
): boolean {
  if (pathname === undefined || href === undefined || href === "") {
    return false;
  }
  const cleanHref = href.split("?")[0]?.split("#")[0] ?? "";
  if (cleanHref === "" || cleanHref === "#") {
    return false;
  }
  if (cleanHref === "/") {
    return pathname === "/";
  }
  return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
}

/**
 * Recursively checks whether any descendant of `item` matches `pathname`.
 */
export function hasActiveSidebarDescendant(
  item: SidebarNavItem,
  pathname: string | undefined,
  depth = 1,
): boolean {
  if (depth > MAX_NAV_DEPTH || item.children === undefined) {
    return false;
  }
  return item.children.some((child) => {
    const active =
      child.isActive !== undefined
        ? child.isActive
        : isSidebarHrefActive(pathname, child.href);
    return active || hasActiveSidebarDescendant(child, pathname, depth + 1);
  });
}
