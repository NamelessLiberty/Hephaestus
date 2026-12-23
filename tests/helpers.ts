import { expect } from "@playwright/test"
import type { Page } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

export const THEMES = [
  "light",
  "dark",
  "amoled",
  "catppuccin-mocha",
  "catppuccin-latte",
  "tokyo-night",
  "nord",
  "dracula",
  "sepia",
  "snow-storm",
] as const
export const VIEWPORTS = [360, 768, 1024, 1280, 1536, 1920] as const

export const DEVICES = [
  { name: "mobile", width: 360, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "small-laptop", width: 1024, height: 768 },
  { name: "standard-laptop", width: 1280, height: 800 },
  { name: "large-desktop", width: 1536, height: 960 },
  { name: "wide-desktop", width: 1920, height: 1080 },
] as const

export async function hasBackdropBlur(page: Page, selector: string): Promise<boolean> {
  return page.locator(selector).first().evaluate((el) => {
    const cs = getComputedStyle(el)
    const bf = cs.backdropFilter || (cs as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter || ""
    return bf.includes("blur(") && bf !== "none"
  })
}

export async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze()
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
}

export function seededRand(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0xffffffff
  }
}
