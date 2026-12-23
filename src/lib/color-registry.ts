export interface ColorRegistryEntry {
  id: string
  name: string
  token: string
}

/**
 * Registry of all Hephaestus base colors from the theme `colors.css` tokens.
 */
export const COLOR_REGISTRY: ColorRegistryEntry[] = [
  { id: "amber", name: "Amber", token: "--amber" },
  { id: "black", name: "Black", token: "--black" },
  { id: "blue", name: "Blue", token: "--blue" },
  { id: "blue-grey", name: "Blue Grey", token: "--blue-grey" },
  { id: "brown", name: "Brown", token: "--brown" },
  { id: "cyan", name: "Cyan", token: "--cyan" },
  { id: "dark-blue", name: "Dark Blue", token: "--dark-blue" },
  { id: "dark-green", name: "Dark Green", token: "--dark-green" },
  { id: "dark-grey", name: "Dark Grey", token: "--dark-grey" },
  {
    id: "dark-purple",
    name: "Dark Purple",
    token: "--dark-purple",
  },
  {
    id: "deep-orange",
    name: "Deep Orange",
    token: "--deep-orange",
  },
  {
    id: "deep-purple",
    name: "Deep Purple",
    token: "--deep-purple",
  },
  { id: "green", name: "Green", token: "--green" },
  { id: "grey", name: "Grey", token: "--grey" },
  { id: "indigo", name: "Indigo", token: "--indigo" },
  { id: "light-blue", name: "Light Blue", token: "--light-blue" },
  {
    id: "light-green",
    name: "Light Green",
    token: "--light-green",
  },
  { id: "light-grey", name: "Light Grey", token: "--light-grey" },
  { id: "lime", name: "Lime", token: "--lime" },
  { id: "orange", name: "Orange", token: "--orange" },
  { id: "pink", name: "Pink", token: "--pink" },
  { id: "purple", name: "Purple", token: "--purple" },
  { id: "red", name: "Red", token: "--red" },
  { id: "teal", name: "Teal", token: "--teal" },
  { id: "white", name: "White", token: "--white" },
  { id: "yellow", name: "Yellow", token: "--yellow" },
  { id: "coral", name: "Coral", token: "--coral" },
  { id: "crimson", name: "Crimson", token: "--crimson" },
  { id: "emerald", name: "Emerald", token: "--emerald" },
  { id: "gold", name: "Gold", token: "--gold" },
  { id: "magenta", name: "Magenta", token: "--magenta" },
  { id: "mint", name: "Mint", token: "--mint" },
  { id: "navy", name: "Navy", token: "--navy" },
  { id: "rose", name: "Rose", token: "--rose" },
  { id: "silver", name: "Silver", token: "--silver" },
  { id: "sky", name: "Sky", token: "--sky" },
  { id: "slate", name: "Slate", token: "--slate" },
  { id: "violet", name: "Violet", token: "--violet" },
]

export const COLOR_REGISTRY_MAP: Record<string, ColorRegistryEntry> = COLOR_REGISTRY.reduce(
  (acc, entry) => {
    acc[entry.id] = entry
    return acc
  },
  {} as Record<string, ColorRegistryEntry>
)

/**
 * Resolves a color registry ID, CSS token name, or raw CSS color string to a usable CSS color value.
 */
export function resolveColorValue(idOrValue?: string | null): string | undefined {
  if (!idOrValue) return undefined
  const byId = COLOR_REGISTRY_MAP[idOrValue]
  if (byId) return `var(${byId.token})`
  if (idOrValue.startsWith("--")) return `var(${idOrValue})`
  return idOrValue
}
