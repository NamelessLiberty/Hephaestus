import * as React from "react";
import { LazyIcon } from "../icons/registry";

/**
 * Resolves an icon prop that may be either a ReactNode or a Tabler icon name string (e.g. `"IconStar"`).
 */
export function renderIconProp(
  icon: React.ReactNode,
  size = 16,
): React.ReactNode {
  if (typeof icon === "string") {
    const trimmed = icon.trim();
    if (trimmed.startsWith("Icon") && trimmed.length > 4) {
      return <LazyIcon name={trimmed} size={size} aria-hidden="true" />;
    }
    return null;
  }
  return icon;
}
