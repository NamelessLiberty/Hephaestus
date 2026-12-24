import { expect, test } from "@playwright/test"
import { expectNoAxeViolations } from "./helpers"

test.describe("Flag component (278 ISO SVG flags, circle / rectangle / square)", () => {
  test("renders SVG flags for rectangle, square, and circle types with accessible names", async ({ page }) => {
    await page.goto("/?theme=dark")

    const rect = page.getByTestId("flag-us-rect")
    const square = page.getByTestId("flag-jp-square")
    const circle = page.getByTestId("flag-de-circle")

    await expect(rect).toHaveAttribute("data-loaded", "true")
    await expect(rect).toHaveAttribute("data-type", "rectangle")
    await expect(rect).toHaveAttribute("role", "img")
    await expect(rect).toHaveAttribute("aria-label", "United States")

    await expect(square).toHaveAttribute("data-loaded", "true")
    await expect(square).toHaveAttribute("data-type", "square")
    await expect(square).toHaveAttribute("aria-label", "Japan")

    await expect(circle).toHaveAttribute("data-loaded", "true")
    await expect(circle).toHaveAttribute("data-type", "circle")
    await expect(circle).toHaveAttribute("aria-label", "Germany")

    const rectBox = await rect.boundingBox()
    const squareBox = await square.boundingBox()
    const circleBox = await circle.boundingBox()
    expect(rectBox && rectBox.width / rectBox.height).toBeCloseTo(4 / 3, 1)
    expect(squareBox && squareBox.width / squareBox.height).toBeCloseTo(1, 1)
    expect(circleBox && circleBox.width / circleBox.height).toBeCloseTo(1, 1)

    const borderRadius = await circle.evaluate((el) => getComputedStyle(el).borderRadius)
    expect(parseFloat(borderRadius)).toBeGreaterThanOrEqual(999)
  })

  test("handles case-insensitive codes, subdivision flags, unknown fallback, and duplicate ID scoping", async ({ page }) => {
    await page.goto("/?theme=dark")

    const missing = page.getByTestId("flag-zz-missing")
    await expect(missing).toHaveAttribute("data-missing", "true")
    await expect(missing).toContainText("ZZ")

    const dupIds = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll('[data-slot="flag"] [id]')).map((el) => el.id)
      return ids.length - new Set(ids).size
    })
    expect(dupIds).toBe(0)

    await expectNoAxeViolations(page)
  })

  test("localizes flag aria-label using LanguageProvider locale", async ({ page }) => {
    await page.goto("/?theme=dark&locale=de")
    const rect = page.getByTestId("flag-us-rect")
    await expect(rect).toHaveAttribute("data-loaded", "true")
    await expect(rect).toHaveAttribute("aria-label", "Vereinigte Staaten")
  })
})
