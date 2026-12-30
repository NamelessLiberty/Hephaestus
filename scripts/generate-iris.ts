import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, basename, extname } from "node:path"

const ROOT = join(import.meta.dir, "..")
const ASSETS_DIR = join(ROOT, "assets", "iris")
const OUT_JSON_DIR = join(ROOT, "iris")
const REGISTRY_PATH = join(ROOT, "src", "components", "iris", "iris-registry.ts")

function normalizeCode(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\.svg$/i, "")
    .replaceAll("_", "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

function buildSilhouetteLayer(inner: string): string {
  const gTransform = inner.match(/<g\b[^>]*\btransform="([^"]+)"/i)?.[1]
  const outerPaths = [...inner.matchAll(/<path\b[^>]*\bd="([^"]+)"/gi)]
    .map((m) => {
      const d = m[1] ?? ""
      const z = d.search(/[zZ]/)
      return z > 0 ? d.slice(0, z + 1) : d
    })
    .filter(Boolean)

  if (outerPaths.length === 0) return ""
  const pathsMarkup = outerPaths.map((d) => `<path d="${d}"/>`).join("")
  const transformAttr = gTransform ? ` transform="${gTransform}"` : ""
  return `<g${transformAttr} fill="var(--iris-fill, #e8e8eb)" stroke="none">${pathsMarkup}</g>`
}

function parseSvg(raw: string): { viewBox: string; body: string } {
  let cleaned = raw
    .replace(/<\?xml[^>]*\?>/gi, "")
    .replace(/<!DOCTYPE[^>]*>/gi, "")
  let prev: string
  do {
    prev = cleaned
    cleaned = cleaned.replace(/<!--[\s\S]*?-->/g, "")
  } while (cleaned !== prev)
  cleaned = cleaned.trim()

  const svgMatch = cleaned.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/i)
  if (!svgMatch) {
    throw new Error("Invalid SVG: missing <svg> root element")
  }

  const attrs = svgMatch[1] ?? ""
  const inner = (svgMatch[2] ?? "").trim()
  const viewBox = attrs.match(/\bviewBox="([^"]+)"/i)?.[1]?.trim() ?? "0 0 600 800"

  const silhouette = buildSilhouetteLayer(inner)

  // Replace monochrome black fills with currentColor so ink stays black via --iris and can tint on states
  const inkBody = inner
    .replace(/\bfill="#(?:000000|000)"/gi, 'fill="currentColor"')
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim()

  const body = `${silhouette}${inkBody}`
  return { viewBox, body }
}

mkdirSync(OUT_JSON_DIR, { recursive: true })
mkdirSync(join(ROOT, "src", "components", "iris"), { recursive: true })

// Clean stale generated JSON files before regenerating
for (const file of readdirSync(OUT_JSON_DIR)) {
  if (file.endsWith(".json")) {
    rmSync(join(OUT_JSON_DIR, file), { force: true })
  }
}

const svgFiles = readdirSync(ASSETS_DIR)
  .filter((f) => extname(f).toLowerCase() === ".svg")
  .sort((a, b) => normalizeCode(basename(a)).localeCompare(normalizeCode(basename(b))))

const codes: string[] = []
for (const file of svgFiles) {
  const code = normalizeCode(basename(file))
  const raw = readFileSync(join(ASSETS_DIR, file), "utf8")
  const data = parseSvg(raw)
  writeFileSync(join(OUT_JSON_DIR, `${code}.json`), `${JSON.stringify(data)}\n`, "utf8")
  codes.push(code)
}

const registrySource = `/**
 * Auto-generated registry of Iris SVG illustrations.
 * Source SVGs live in \`assets/iris/<code>.svg\`.
 * Lazy-loaded JSON modules live in \`iris/<code>.json\`.
 * Regenerate after adding/updating SVGs with: \`bun scripts/generate-iris.ts\`
 */

export interface IrisData {
  viewBox: string
  body: string
}

export const IRIS_CODES = [
${codes.map((c) => `  "${c}",`).join("\n")}
] as const

export type IrisCode = (typeof IRIS_CODES)[number]

const IRIS_LOADERS: Record<string, () => Promise<{ default: IrisData }>> = {
${codes.map((c) => `  "${c}": () => import("../../../iris/${c}.json"),`).join("\n")}
}

const irisCache = new Map<string, IrisData>()
const pendingLoads = new Map<string, Promise<IrisData | null>>()

export function normalizeIrisCode(code: string): string {
  return code
    .trim()
    .toLowerCase()
    .replace(/\\.svg$/i, "")
    .replaceAll("_", "-")
    .replace(/\\s+/g, "-")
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
  return FALLBACK_LABELS[normalized] ?? \`Iris \${normalized.replaceAll("-", " ")}\`
}
`

writeFileSync(REGISTRY_PATH, registrySource, "utf8")
console.log(`Generated ${codes.length} Iris assets: ${codes.join(", ")}`)
