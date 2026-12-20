import * as React from "react"
import { LazyIcon } from "../icons/registry"

const DEFAULT_ICON_PROP_SIZE = 16
const ICON_NAME_PREFIX_LENGTH = 4

/**
 * Resolves an icon prop that may be either a ReactNode or a Tabler icon name string (e.g. `"IconStar"`).
 */
export function renderIconProp(icon: React.ReactNode, size = DEFAULT_ICON_PROP_SIZE): React.ReactNode {
  if (typeof icon === "string") {
    const trimmed = icon.trim()
    if (trimmed.startsWith("Icon") && trimmed.length > ICON_NAME_PREFIX_LENGTH) {
      return <LazyIcon name={trimmed} size={size} aria-hidden="true" />
    }
    return null
  }
  return icon
}
