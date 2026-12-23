import fs from "node:fs"
import path from "node:path"
import { expect, test } from "@playwright/test"
import type { Page } from "@playwright/test"

const LOCALES_DIR = path.resolve(import.meta.dirname, "../locales")
const SUPPORTED_LOCALES = fs
  .readdirSync(LOCALES_DIR)
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/, ""))
  .sort()
const RTL_LOCALES = new Set(["ar", "ar-EG", "apc", "he", "fa", "ur"])
const MAX_CLS = 0.05
const MOBILE_WIDTH = 320
const DESKTOP_WIDTH = 1280
const MOBILE_HEIGHT = 720
const DESKTOP_HEIGHT = 800

interface LocaleExpectation {
  code: string
  dir: "ltr" | "rtl"
  breadcrumb: string
  caption: string
  sortByName: string
  selectedAll: string
}

function loadLocaleExpectation(code: string): LocaleExpectation {
  const filePath = path.join(LOCALES_DIR, `${code}.json`)
  const data = JSON.parse(fs.readFileSync(filePath, "utf8")) as {
    hephaestus: {
      breadcrumb: { label: string }
      table: { caption: string; sortBy: string; selectAllRows: string }
    }
  }
  return {
    code,
    dir: RTL_LOCALES.has(code) ? "rtl" : "ltr",
    breadcrumb: data.hephaestus.breadcrumb.label,
    caption: data.hephaestus.table.caption,
    sortByName: data.hephaestus.table.sortBy.replace("{column}", "Name"),
    selectedAll: data.hephaestus.table.selectAllRows,
  }
}

const ALL_LOCALE_EXPECTATIONS = SUPPORTED_LOCALES.map(loadLocaleExpectation)

async function installClsObserver(page: Page) {
  await page.addInitScript(() => {
    const win = window as unknown as { __hephaestusCls?: number }
    win.__hephaestusCls = 0
    if (typeof PerformanceObserver !== "undefined") {
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const shift = entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean }
            if (!shift.hadRecentInput && typeof shift.value === "number") {
              win.__hephaestusCls = (win.__hephaestusCls ?? 0) + shift.value
            }
          }
        })
        observer.observe({ type: "layout-shift", buffered: true })
      } catch {
        // Ignore if layout-shift is unsupported
      }
    }
  })
}

async function getCls(page: Page): Promise<number> {
  return page.evaluate(() => {
    const win = window as unknown as { __hephaestusCls?: number }
    return win.__hephaestusCls ?? 0
  })
}

async function assertNoLayoutIssues(page: Page, viewportWidth: number) {
  const report = await page.evaluate((vw) => {
    const docEl = document.documentElement
    const overflow = docEl.scrollWidth > docEl.clientWidth + 1

    const headerControls = Array.from(document.querySelectorAll("header button, header select")) as HTMLElement[]
    const zeroSizedControls: string[] = []
    const clippedControls: string[] = []
    const headerRects: { label: string; rect: DOMRect }[] = []

    for (const el of headerControls) {
      const r = el.getBoundingClientRect()
      const label = el.textContent?.trim() || el.getAttribute("aria-label") || el.tagName
      if (r.width <= 0 || r.height <= 0) {
        zeroSizedControls.push(label)
      }
      if (r.left < -1 || r.right > vw + 1) {
        clippedControls.push(`${label} (left=${Math.round(r.left)}, right=${Math.round(r.right)}, vw=${vw})`)
      }
      headerRects.push({ label, rect: r })
    }

    const overlappingControls: string[] = []
    for (let i = 0; i < headerRects.length; i++) {
      for (let j = i + 1; j < headerRects.length; j++) {
        const a = headerRects[i]!
        const b = headerRects[j]!
        const overlapX = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left)
        const overlapY = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top)
        if (overlapX > 1 && overlapY > 1) {
          overlappingControls.push(`${a.label} <-> ${b.label}`)
        }
      }
    }

    const tableHeaders = Array.from(document.querySelectorAll('[data-slot="data-table"] th')) as HTMLElement[]
    const zeroSizedHeaders: string[] = []
    for (const th of tableHeaders) {
      const r = th.getBoundingClientRect()
      if (r.width <= 0 || r.height <= 0) {
        zeroSizedHeaders.push(th.textContent?.trim() || "th")
      }
    }

    const bodyText = document.body.innerText
    const rawKeyLeak = /\bhephaestus\.[a-zA-Z0-9_.]+|\bbreadcrumb\.label\b/.test(bodyText)
    const rawPlaceholderLeak = /\{(count|column|width|row|item|position|label|page|current|total|index)\}/.test(bodyText)

    const ariaRawLeaks: string[] = []
    for (const el of document.querySelectorAll("[aria-label]")) {
      const val = el.getAttribute("aria-label") ?? ""
      if (
        /\bhephaestus\.[a-zA-Z0-9_.]+|\bbreadcrumb\.label\b/.test(val) ||
        /\{(count|column|width|row|item|position|label|page|current|total|index)\}/.test(val)
      ) {
        ariaRawLeaks.push(val)
      }
    }

    return {
      overflow,
      scrollWidth: docEl.scrollWidth,
      clientWidth: docEl.clientWidth,
      zeroSizedControls,
      clippedControls,
      overlappingControls,
      zeroSizedHeaders,
      rawKeyLeak,
      rawPlaceholderLeak,
      ariaRawLeaks,
    }
  }, viewportWidth)

  expect(report.overflow, `Horizontal overflow: scrollWidth=${report.scrollWidth} > clientWidth=${report.clientWidth}`).toBe(false)
  expect(report.zeroSizedControls, "Zero-sized header controls").toEqual([])
  expect(report.clippedControls, "Clipped header controls").toEqual([])
  expect(report.overlappingControls, "Overlapping header controls").toEqual([])
  expect(report.zeroSizedHeaders, "Zero-sized table headers").toEqual([])
  expect(report.rawKeyLeak, "Raw translation key leaked into body").toBe(false)
  expect(report.rawPlaceholderLeak, "Raw interpolation placeholder leaked into body").toBe(false)
  expect(report.ariaRawLeaks, "Raw key or placeholder leaked into aria-label").toEqual([])
}

test.describe("Lazy-loaded locales (all 52 locales/<isoCode>.json)", () => {
  for (const loc of ALL_LOCALE_EXPECTATIONS) {
    test(`loads ${loc.code}.json (${loc.dir}) with zero overflow, clipping, or CLS`, async ({ page }) => {
      await installClsObserver(page)

      // Desktop check (1280px)
      await page.setViewportSize({ width: DESKTOP_WIDTH, height: DESKTOP_HEIGHT })
      await page.goto(`/?theme=dark&locale=${loc.code}`)
      await expect(page.locator("html")).toHaveAttribute("lang", loc.code)
      await expect(page.locator("html")).toHaveAttribute("dir", loc.dir)
      await expect(page.locator('[data-slot="breadcrumb"]')).toHaveAttribute("aria-label", loc.breadcrumb)
      await expect(page.locator('[data-slot="data-table"] caption')).toHaveText(loc.caption)
      await expect(page.locator('[data-slot="data-table"] th button:not([role="checkbox"])').first()).toHaveAttribute("aria-label", loc.sortByName)
      await expect(page.locator('[data-slot="data-table"] th [role="checkbox"]').first()).toHaveAttribute("aria-label", loc.selectedAll)

      // Verify formatted interpolation in DataTable row selection announcement
      await page.locator('[data-slot="data-table"] th [role="checkbox"]').first().click()
      await assertNoLayoutIssues(page, DESKTOP_WIDTH)
      const desktopCls = await getCls(page)
      expect(desktopCls, `Desktop CLS for ${loc.code}`).toBeLessThanOrEqual(MAX_CLS)

      // Mobile check (320px)
      await page.setViewportSize({ width: MOBILE_WIDTH, height: MOBILE_HEIGHT })
      await page.waitForTimeout(50)
      await assertNoLayoutIssues(page, MOBILE_WIDTH)
    })
  }

  test("switching locales dynamically across diverse scripts preserves low CLS and updates UI", async ({ page }) => {
    await installClsObserver(page)
    await page.setViewportSize({ width: DESKTOP_WIDTH, height: DESKTOP_HEIGHT })
    await page.goto("/?theme=dark&locale=en-US")

    const sequence = [
      { group: "en", variant: "en-US", code: "en-US" },
      { group: "ar", variant: "ar-EG", code: "ar-EG" },
      { group: "ja", code: "ja" },
      { group: "zh", variant: "yue", code: "yue" },
      { group: "he", code: "he" },
      { group: "hi", code: "hi" },
      { group: "ur", code: "ur" },
      { group: "ar", variant: "apc", code: "apc" },
      { group: "zh", variant: "wuu", code: "wuu" },
      { group: "en", variant: "en-GB", code: "en-GB" },
    ] as const
    const byCode = new Map(ALL_LOCALE_EXPECTATIONS.map((item) => [item.code, item]))

    let prevDir: "ltr" | "rtl" = "ltr"
    for (const step of sequence) {
      const expected = byCode.get(step.code)!
      const clsBefore = await getCls(page)
      await page.getByTestId("language-select").selectOption(step.group)
      if ("variant" in step && step.variant) {
        await page.getByTestId("variant-select").selectOption(step.variant)
      }
      await expect(page.locator("html")).toHaveAttribute("lang", step.code)
      await expect(page.locator("html")).toHaveAttribute("dir", expected.dir)
      await expect(page.locator('[data-slot="breadcrumb"]')).toHaveAttribute("aria-label", expected.breadcrumb)
      await expect(page.locator('[data-slot="data-table"] caption')).toHaveText(expected.caption)
      await assertNoLayoutIssues(page, DESKTOP_WIDTH)
      const clsAfter = await getCls(page)
      if (prevDir === expected.dir) {
        expect(clsAfter - clsBefore, `Same-direction CLS when switching to ${step.code}`).toBeLessThanOrEqual(MAX_CLS)
      }
      prevDir = expected.dir
    }
  })

  test("regional aliases and base prefix fallbacks resolve properly", async ({ page }) => {
    const cases = [
      { query: "zh-SG", dir: "ltr", code: "zh-CN" },
      { query: "no", dir: "ltr", code: "nb" },
      { query: "ar-EG", dir: "rtl", code: "ar-EG" },
      { query: "ar-LB", dir: "rtl", code: "apc" },
      { query: "ar-MA", dir: "rtl", code: "ar" },
      { query: "zh-yue", dir: "ltr", code: "yue" },
      { query: "pt-BR", dir: "ltr", code: "pt" },
      { query: "en_gb", dir: "ltr", code: "en-GB" },
    ] as const
    const byCode = new Map(ALL_LOCALE_EXPECTATIONS.map((item) => [item.code, item]))

    for (const c of cases) {
      const expected = byCode.get(c.code)!
      await page.goto(`/?theme=dark&locale=${c.query}`)
      await expect(page.locator("html")).toHaveAttribute("dir", c.dir)
      await expect(page.locator('[data-slot="breadcrumb"]')).toHaveAttribute("aria-label", expected.breadcrumb)
      await expect(page.locator('[data-slot="data-table"] caption')).toHaveText(expected.caption)
    }
  })

  test("unknown locale gracefully falls back to English defaults", async ({ page }) => {
    await page.goto("/?theme=dark&locale=zz-ZZ")
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr")
    await expect(page.locator('[data-slot="breadcrumb"]')).toHaveAttribute("aria-label", "Breadcrumb")
    await expect(page.locator('[data-slot="data-table"] caption')).toHaveText("Data table")
  })
})
