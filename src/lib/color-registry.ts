export interface ColorRegistryEntry {
  id: string;
  name: string;
  token: string;
}

/**
 * Registry of all Hephaestus base colors from the theme `colors.css` tokens.
 */
export const COLOR_REGISTRY: ColorRegistryEntry[] = [
  { id: "amber", name: "Amber", token: "--color-amber-vibrant" },
  { id: "black", name: "Black", token: "--color-black-vibrant" },
  { id: "blue", name: "Blue", token: "--color-blue-vibrant" },
  { id: "blue-grey", name: "Blue Grey", token: "--color-blue-grey-vibrant" },
  { id: "brown", name: "Brown", token: "--color-brown-vibrant" },
  { id: "cyan", name: "Cyan", token: "--color-cyan-vibrant" },
  { id: "dark-blue", name: "Dark Blue", token: "--color-dark-blue-vibrant" },
  { id: "dark-green", name: "Dark Green", token: "--color-dark-green-vibrant" },
  { id: "dark-grey", name: "Dark Grey", token: "--color-dark-grey-vibrant" },
  {
    id: "dark-purple",
    name: "Dark Purple",
    token: "--color-dark-purple-vibrant",
  },
  {
    id: "deep-orange",
    name: "Deep Orange",
    token: "--color-deep-orange-vibrant",
  },
  {
    id: "deep-purple",
    name: "Deep Purple",
    token: "--color-deep-purple-vibrant",
  },
  { id: "green", name: "Green", token: "--color-green-vibrant" },
  { id: "grey", name: "Grey", token: "--color-grey-vibrant" },
  { id: "indigo", name: "Indigo", token: "--color-indigo-vibrant" },
  { id: "light-blue", name: "Light Blue", token: "--color-light-blue-vibrant" },
  {
    id: "light-green",
    name: "Light Green",
    token: "--color-light-green-vibrant",
  },
  { id: "light-grey", name: "Light Grey", token: "--color-light-grey-vibrant" },
  { id: "lime", name: "Lime", token: "--color-lime-vibrant" },
  { id: "orange", name: "Orange", token: "--color-orange-vibrant" },
  { id: "pink", name: "Pink", token: "--color-pink-vibrant" },
  { id: "purple", name: "Purple", token: "--color-purple-vibrant" },
  { id: "red", name: "Red", token: "--color-red-vibrant" },
  { id: "teal", name: "Teal", token: "--color-teal-vibrant" },
  { id: "white", name: "White", token: "--color-white-vibrant" },
  { id: "yellow", name: "Yellow", token: "--color-yellow-vibrant" },
  { id: "coral", name: "Coral", token: "--color-coral-vibrant" },
  { id: "crimson", name: "Crimson", token: "--color-crimson-vibrant" },
  { id: "emerald", name: "Emerald", token: "--color-emerald-vibrant" },
  { id: "gold", name: "Gold", token: "--color-gold-vibrant" },
  { id: "magenta", name: "Magenta", token: "--color-magenta-vibrant" },
  { id: "mint", name: "Mint", token: "--color-mint-vibrant" },
  { id: "navy", name: "Navy", token: "--color-navy-vibrant" },
  { id: "rose", name: "Rose", token: "--color-rose-vibrant" },
  { id: "silver", name: "Silver", token: "--color-silver-vibrant" },
  { id: "sky", name: "Sky", token: "--color-sky-vibrant" },
  { id: "slate", name: "Slate", token: "--color-slate-vibrant" },
  { id: "violet", name: "Violet", token: "--color-violet-vibrant" },
];

export const COLOR_REGISTRY_MAP: Record<string, ColorRegistryEntry> =
  COLOR_REGISTRY.reduce(
    (acc, entry) => {
      acc[entry.id] = entry;
      return acc;
    },
    {} as Record<string, ColorRegistryEntry>,
  );

/**
 * Resolves a color registry ID, CSS token name, or raw CSS color string to a usable CSS color value.
 */
export function resolveColorValue(
  idOrValue?: string | null,
): string | undefined {
  if (!idOrValue) return undefined;
  const byId = COLOR_REGISTRY_MAP[idOrValue];
  if (byId) return `var(${byId.token})`;
  if (idOrValue.startsWith("--")) return `var(${idOrValue})`;
  return idOrValue;
}
