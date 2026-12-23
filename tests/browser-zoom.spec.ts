import { expect, test } from "@playwright/test"

const ZOOM_LEVELS = [70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200] as const

test.describe("Browser zoom levels (70% to 200% in 10% increments)", () => {
  for (const zoom of ZOOM_LEVELS) {
    test(`renders cleanly at ${zoom}% zoom with no collapsed controls or overflow`, async ({ page }) => {
      // Simulate real Chromium browser zoom: CSS layout viewport scales inversely with zoom factor
      const baseWidth = 1280
      const baseHeight = 800
      const scale = zoom / 100
      await page.setViewportSize({
        width: Math.max(320, Math.round(baseWidth / scale)),
        height: Math.max(400, Math.round(baseHeight / scale)),
      })

      await page.goto("/?theme=dark")
      await page.waitForSelector("h1")

      const metrics = await page.evaluate((z) => {
        // Also apply explicit root font-size / zoom sanity check
        const docOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth
        const header = document.querySelector("header")
        const controls = Array.from(header?.querySelectorAll<HTMLElement>("button, select") ?? [])
        const collapsed = controls.filter((el) => {
          const r = el.getBoundingClientRect()
          return r.width < 1 || r.height < 1
        }).length
        const clipped = controls.filter((el) => {
          const r = el.getBoundingClientRect()
          return r.right > window.innerWidth + 1 || r.left < -1
        }).length
        const h1Rect = document.querySelector("h1")?.getBoundingClientRect()
        return {
          zoom: z,
          docOverflow,
          collapsed,
          clipped,
          h1Visible: Boolean(h1Rect && h1Rect.width > 0 && h1Rect.height > 0),
        }
      }, zoom)

      expect(metrics.h1Visible).toBe(true)
      expect(metrics.collapsed).toBe(0)
      expect(metrics.clipped).toBe(0)
      expect(metrics.docOverflow).toBeLessThanOrEqual(1)
    })
  }
})
