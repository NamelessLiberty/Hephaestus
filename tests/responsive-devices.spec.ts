import { expect, test } from "@playwright/test"
import { DEVICES, expectNoAxeViolations } from "./helpers"

const TEST_LOCALES = ["en-US", "ar", "zh-HK", "de"] as const
const MAX_CLS = 0.05

test.describe("Responsive device matrix (mobile 360px to large desktop 1536px+)", () => {
  for (const device of DEVICES) {
    for (const locale of TEST_LOCALES) {
      test(`${device.name} (${device.width}x${device.height}) [${locale}]: no overflow, low CLS, controls visible`, async ({ page }) => {
        await page.setViewportSize({ width: device.width, height: device.height })
        await page.addInitScript(() => {
          ;(window as unknown as { __cls: number }).__cls = 0
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
              if (!entry.hadRecentInput && typeof entry.value === "number") {
                ;(window as unknown as { __cls: number }).__cls += entry.value
              }
            }
          }).observe({ type: "layout-shift", buffered: true })
        })

        await page.goto(`/?theme=dark&locale=${locale}`)
        await page.waitForSelector("h1")

        const metrics = await page.evaluate(() => {
          const docOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth
          const header = document.querySelector("header")
          const headerControls = Array.from(header?.querySelectorAll<HTMLElement>("button, select") ?? [])
          const collapsed = headerControls.filter((el) => {
            const r = el.getBoundingClientRect()
            return r.width < 1 || r.height < 1
          }).length
          const clippedRight = headerControls.filter((el) => {
            const r = el.getBoundingClientRect()
            return r.right > window.innerWidth + 1 || r.left < -1
          }).length
          return {
            docOverflow,
            collapsed,
            clippedRight,
            cls: (window as unknown as { __cls: number }).__cls ?? 0,
          }
        })

        expect(metrics.docOverflow).toBeLessThanOrEqual(1)
        expect(metrics.collapsed).toBe(0)
        expect(metrics.clippedRight).toBe(0)
        expect(metrics.cls).toBeLessThanOrEqual(MAX_CLS)

        // Dialog fits cleanly inside viewport bounds
        await page.getByTestId("open-dialog").click()
        const dialog = page.locator('[data-slot="dialog-content"]')
        await expect(dialog).toBeVisible()
        const box = await dialog.boundingBox()
        expect(box).not.toBeNull()
        if (box) {
          expect(box.x).toBeGreaterThanOrEqual(-1)
          expect(box.y).toBeGreaterThanOrEqual(-1)
          expect(box.x + box.width).toBeLessThanOrEqual(device.width + 1)
          expect(box.y + box.height).toBeLessThanOrEqual(device.height + 1)
        }
        await page.keyboard.press("Escape")
        await expect(dialog).toBeHidden()
      })
    }
  }

  test("axe-core WCAG 2.1 AA passes on mobile (360px) and large desktop (1536px)", async ({ page }) => {
    for (const device of [DEVICES[0], DEVICES[4]]) {
      await page.setViewportSize({ width: device.width, height: device.height })
      await page.goto("/?theme=dark")
      await page.waitForSelector("h1")
      await expectNoAxeViolations(page)
    }
  })
})
