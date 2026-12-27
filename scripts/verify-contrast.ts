function hexToSrgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function linearToSrgb(v: number) {
  return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055
}
function srgbToLinear(v: number) {
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
}
function oklchToSrgb(L: number, C: number, H: number): [number, number, number] {
  const hRad = (H * Math.PI) / 180
  const a = C * Math.cos(hRad),
    b = C * Math.sin(hRad)
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b
  const l = l_ ** 3,
    m = m_ ** 3,
    s = s_ ** 3
  return [
    clamp01(linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)),
    clamp01(linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)),
    clamp01(linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)),
  ]
}
function srgbToOklch(srgb: [number, number, number]): [number, number, number] {
  const r = srgbToLinear(srgb[0]),
    g = srgbToLinear(srgb[1]),
    b = srgbToLinear(srgb[2])
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.hypot(a, bb)
  let H = (Math.atan2(bb, a) * 180) / Math.PI
  if (H < 0) H += 360
  return [L, C, H]
}
function relLum(srgb: [number, number, number]) {
  return 0.2126 * srgbToLinear(srgb[0]) + 0.7152 * srgbToLinear(srgb[1]) + 0.0722 * srgbToLinear(srgb[2])
}
function contrast(a: [number, number, number], b: [number, number, number]) {
  const la = relLum(a),
    lb = relLum(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}
function blend(fg: [number, number, number], bg: [number, number, number], alpha: number): [number, number, number] {
  return [fg[0] * alpha + bg[0] * (1 - alpha), fg[1] * alpha + bg[1] * (1 - alpha), fg[2] * alpha + bg[2] * (1 - alpha)]
}

console.log("BASE OKLCH:")
console.log(
  "  Onyx #111111          :",
  srgbToOklch(hexToSrgb("#111111"))
    .map((x) => x.toFixed(4))
    .join(" ")
)
console.log(
  "  Majorelle Blue #6050DC:",
  srgbToOklch(hexToSrgb("#6050DC"))
    .map((x) => x.toFixed(4))
    .join(" ")
)
console.log(
  "  Secondary Green #50DC61:",
  srgbToOklch(hexToSrgb("#50DC61"))
    .map((x) => x.toFixed(4))
    .join(" ")
)
console.log(
  "  Triadic Accent #DC6050:",
  srgbToOklch(hexToSrgb("#DC6050"))
    .map((x) => x.toFixed(4))
    .join(" ")
)
console.log("  #DC6050 on #111111    :", contrast(hexToSrgb("#DC6050"), hexToSrgb("#111111")).toFixed(2))
console.log("  #DC6050 on #000000    :", contrast(hexToSrgb("#DC6050"), [0, 0, 0]).toFixed(2))
console.log("  #DC6050 on #FFFFFF    :", contrast(hexToSrgb("#DC6050"), [1, 1, 1]).toFixed(2))
console.log("  oklch(0.71 0.17 28) on #111111:", contrast(oklchToSrgb(0.71, 0.17, 28), hexToSrgb("#111111")).toFixed(2))
console.log("  oklch(0.71 0.17 28) on #000000:", contrast(oklchToSrgb(0.71, 0.17, 28), [0, 0, 0]).toFixed(2))
console.log("  oklch(0.50 0.19 28) on #FFFFFF:", contrast(oklchToSrgb(0.5, 0.19, 28), [1, 1, 1]).toFixed(2))

const themes = {
  dark: {
    bg: hexToSrgb("#111111"),
    fg: oklchToSrgb(0.96, 0, 0),
    surface: oklchToSrgb(0.22, 0, 0),
    surfaceFg: oklchToSrgb(0.94, 0, 0),
    accent: oklchToSrgb(0.28, 0, 0),
    muted: oklchToSrgb(0.71, 0, 0),
    primary: oklchToSrgb(0.67, 0.175, 281.3),
    primaryFg: hexToSrgb("#111111"),
    secondary: hexToSrgb("#50DC61"),
    secondaryFg: hexToSrgb("#111111"),
    negative: oklchToSrgb(0.7, 0.2, 25),
    positive: oklchToSrgb(0.76, 0.18, 146),
    warning: oklchToSrgb(0.8, 0.15, 78),
    border: blend([1, 1, 1], hexToSrgb("#111111"), 0.36),
    frostBg: oklchToSrgb(0.16, 0, 0),
    frostAlpha: 0.8,
    opp: [1, 1, 1] as [number, number, number],
  },
  light: {
    bg: [1, 1, 1] as [number, number, number],
    fg: hexToSrgb("#111111"),
    surface: oklchToSrgb(0.968, 0, 0),
    surfaceFg: hexToSrgb("#111111"),
    accent: oklchToSrgb(0.925, 0, 0),
    muted: oklchToSrgb(0.43, 0, 0),
    primary: hexToSrgb("#6050DC"),
    primaryFg: [1, 1, 1] as [number, number, number],
    secondary: oklchToSrgb(0.48, 0.155, 146.5),
    secondaryFg: [1, 1, 1] as [number, number, number],
    negative: oklchToSrgb(0.49, 0.21, 26),
    positive: oklchToSrgb(0.45, 0.15, 146.5),
    warning: oklchToSrgb(0.48, 0.13, 62),
    border: blend(hexToSrgb("#111111"), [1, 1, 1], 0.45),
    frostBg: [1, 1, 1] as [number, number, number],
    frostAlpha: 0.82,
    opp: [0, 0, 0] as [number, number, number],
  },
  amoled: {
    bg: [0, 0, 0] as [number, number, number],
    fg: oklchToSrgb(0.985, 0, 0),
    surface: hexToSrgb("#111111"),
    surfaceFg: oklchToSrgb(0.985, 0, 0),
    accent: oklchToSrgb(0.22, 0, 0),
    muted: oklchToSrgb(0.71, 0, 0),
    primary: oklchToSrgb(0.66, 0.18, 281.3),
    primaryFg: [0, 0, 0] as [number, number, number],
    secondary: hexToSrgb("#50DC61"),
    secondaryFg: [0, 0, 0] as [number, number, number],
    negative: oklchToSrgb(0.69, 0.2, 25),
    positive: oklchToSrgb(0.75, 0.18, 146),
    warning: oklchToSrgb(0.79, 0.15, 78),
    border: blend([1, 1, 1], [0, 0, 0], 0.36),
    frostBg: oklchToSrgb(0.11, 0, 0),
    frostAlpha: 0.82,
    opp: [1, 1, 1] as [number, number, number],
  },
}

let allPass = true
for (const [name, t] of Object.entries(themes)) {
  const frostOverBg = blend(t.frostBg, t.bg, t.frostAlpha)
  const frostOverOpp = blend(t.frostBg, t.opp, t.frostAlpha)
  console.log(`\n=== ${name.toUpperCase()} ===`)
  const pairs: Array<[string, [number, number, number], [number, number, number], number]> = [
    ["fg / bg", t.fg, t.bg, 4.5],
    ["surfaceFg / surface", t.surfaceFg, t.surface, 4.5],
    ["muted / bg", t.muted, t.bg, 4.5],
    ["muted / surface", t.muted, t.surface, 4.5],
    ["muted / accent", t.muted, t.accent, 4.5],
    ["muted / frostOverBg", t.muted, frostOverBg, 4.5],
    ["fg / frostOverOpp (worst)", t.fg, frostOverOpp, 4.5],
    ["primary / bg (text)", t.primary, t.bg, 4.5],
    ["primary / surface (text)", t.primary, t.surface, 4.5],
    ["primaryFg / primary", t.primaryFg, t.primary, 4.5],
    ["secondary / bg (text)", t.secondary, t.bg, 4.5],
    ["secondary / surface (text)", t.secondary, t.surface, 4.5],
    ["secondaryFg / secondary", t.secondaryFg, t.secondary, 4.5],
    ["negative / bg", t.negative, t.bg, 4.5],
    ["positive / bg", t.positive, t.bg, 4.5],
    ["warning / bg", t.warning, t.bg, 4.5],
    ["border / bg (UI)", t.border, t.bg, 3.0],
  ]
  for (const [label, c1, c2, min] of pairs) {
    const r = contrast(c1, c2)
    const ok = r >= min
    if (!ok) allPass = false
    console.log(`  [${ok ? "PASS" : "FAIL"}] ${label.padEnd(28)} ${r.toFixed(2)}:1 (min ${min}:1)`)
  }
}
console.log(`\nALL PASS: ${allPass}`)
