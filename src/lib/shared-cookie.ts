const ONE_YEAR_SECONDS = 31_536_000

function isIpOrLocalhost(hostname: string): boolean {
  const clean = hostname.trim().toLowerCase()
  if (!clean || clean === "localhost" || clean === "127.0.0.1" || clean === "::1") return true
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(clean)) return true
  if (clean.startsWith("[") && clean.endsWith("]")) return true
  return !clean.includes(".")
}

/**
 * Resolves the parent cookie domain so preferences are shared across subdomains
 * (e.g. `eleuthia.nl.com` and `minerva.nl.com` -> `.nl.com`).
 * Returns `undefined` on `localhost` / IP addresses (browsers already share cookies across ports on `localhost`).
 */
export function resolveSharedCookieDomain(explicitDomain?: string): string | undefined {
  if (explicitDomain) {
    const clean = explicitDomain.trim().toLowerCase().replace(/^\.+/, "")
    return isIpOrLocalhost(clean) ? undefined : `.${clean}`
  }
  if (typeof window === "undefined") return undefined
  const host = window.location.hostname.trim().toLowerCase()
  if (isIpOrLocalhost(host)) return undefined
  const parts = host.split(".").filter(Boolean)
  if (parts.length < 2) return undefined
  return `.${parts.slice(-2).join(".")}`
}

export function readSharedCookie(name: string): string | null {
  if (typeof document === "undefined") return null
  try {
    const prefix = `${encodeURIComponent(name)}=`
    for (const part of document.cookie.split(";")) {
      const trimmed = part.trim()
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length))
      }
    }
  } catch {
    // Ignore cookie access errors
  }
  return null
}

export function writeSharedCookie(name: string, value: string, options?: { domain?: string; maxAgeSeconds?: number }): void {
  if (typeof document === "undefined") return
  try {
    const domain = resolveSharedCookieDomain(options?.domain)
    const maxAge = options?.maxAgeSeconds ?? ONE_YEAR_SECONDS
    const attrs = [
      `${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
      "Path=/",
      `Max-Age=${maxAge}`,
      "SameSite=Lax",
    ]
    if (domain) attrs.push(`Domain=${domain}`)
    if (typeof window !== "undefined" && window.location.protocol === "https:") {
      attrs.push("Secure")
    }
    document.cookie = attrs.join("; ")
  } catch {
    // Ignore cookie write errors
  }
}

/**
 * Reads a shared preference strictly from cookies (never touches `localStorage`).
 */
export function readSharedPreference(key: string): string | null {
  const fromCookie = readSharedCookie(key)
  return fromCookie !== null && fromCookie.length > 0 ? fromCookie : null
}
