/**
 * Auto-generated registry of Iris SVG illustrations.
 * Source SVGs live in `assets/iris/<code>.svg`.
 * Lazy-loaded JSON modules live in `iris/<code>.json`.
 * Regenerate after adding/updating SVGs with: `bun scripts/generate-iris.ts`
 */

export interface IrisData {
  viewBox: string
  body: string
}

export const IRIS_CODES = [
  "celebrate",
  "cover-eyes",
  "error",
  "peek",
  "verify",
  "welcome",
] as const

export type IrisCode = (typeof IRIS_CODES)[number]

const IRIS_LOADERS: Record<string, () => Promise<{ default: IrisData }>> = {
  "celebrate": () => import("../../../iris/celebrate.json"),
  "cover-eyes": () => import("../../../iris/cover-eyes.json"),
  "error": () => import("../../../iris/error.json"),
  "peek": () => import("../../../iris/peek.json"),
  "verify": () => import("../../../iris/verify.json"),
  "welcome": () => import("../../../iris/welcome.json"),
}

const irisCache = new Map<string, IrisData>()
const pendingLoads = new Map<string, Promise<IrisData | null>>()

export function normalizeIrisCode(code: string): string {
  return code
    .trim()
    .toLowerCase()
    .replace(/\.svg$/i, "")
    .replaceAll("_", "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

export function isSupportedIrisCode(code: string): code is IrisCode {
  return normalizeIrisCode(code) in IRIS_LOADERS
}

export function getLoadedIrisData(code: string): IrisData | null {
  return irisCache.get(normalizeIrisCode(code)) ?? null
}

export async function loadIrisData(code: string): Promise<IrisData | null> {
  const normalized = normalizeIrisCode(code)
  const cached = irisCache.get(normalized)
  if (cached) return cached

  const loader = IRIS_LOADERS[normalized]
  if (!loader) return null

  const inflight = pendingLoads.get(normalized)
  if (inflight) return inflight

  const promise = loader()
    .then((mod) => {
      const data = mod.default
      irisCache.set(normalized, data)
      pendingLoads.delete(normalized)
      return data
    })
    .catch(() => {
      pendingLoads.delete(normalized)
      return null
    })

  pendingLoads.set(normalized, promise)
  return promise
}

const FALLBACK_LABELS: Record<string, string> = {
  "welcome": "Iris waving hello",
  "cover-eyes": "Iris covering her eyes",
  "peek": "Iris peeking playfully",
  "verify": "Iris presenting a verification key",
  "celebrate": "Iris celebrating",
  "error": "Iris startled by an error",
}

export function getIrisDefaultLabel(code: string): string {
  const normalized = normalizeIrisCode(code)
  return FALLBACK_LABELS[normalized] ?? `Iris ${normalized.replaceAll("-", " ")}`
}
