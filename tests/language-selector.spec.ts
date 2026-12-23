import { expect, test } from "@playwright/test"
import { expectNoAxeViolations } from "./helpers"

test.describe("LanguageSelector cascading dropdowns", () => {
  test("Chinese reveals Simplified, Traditional, Traditional (HK), Yue (Cantonese), and Wu variants", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/?theme=dark&locale=en-US")

    const langSelect = page.getByTestId("language-select")
    await langSelect.selectOption("zh")

    const variantSelect = page.getByTestId("variant-select")
    await expect(variantSelect).toBeVisible()
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN")

    const optionValues = await variantSelect.locator("option").evaluateAll((opts) =>
      opts.map((opt) => (opt as HTMLOptionElement).value)
    )
    expect(optionValues).toEqual(["zh-CN", "zh-TW", "zh-HK", "yue", "wuu"])

    await variantSelect.selectOption("yue")
    await expect(page.locator("html")).toHaveAttribute("lang", "yue")
    await expect(page.locator('[data-slot="data-table"] caption')).toHaveText("資料表")

    await variantSelect.selectOption("wuu")
    await expect(page.locator("html")).toHaveAttribute("lang", "wuu")
    await expect(page.locator('[data-slot="data-table"] caption')).toHaveText("数据表")
  })

  test("English reveals American, British, and Australian variants", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/?theme=dark&locale=ja")

    await page.getByTestId("language-select").selectOption("en")
    const variantSelect = page.getByTestId("variant-select")
    await expect(variantSelect).toBeVisible()
    await expect(page.locator("html")).toHaveAttribute("lang", "en-US")

    const optionValues = await variantSelect.locator("option").evaluateAll((opts) =>
      opts.map((opt) => (opt as HTMLOptionElement).value)
    )
    expect(optionValues).toEqual(["en-US", "en-GB", "en-AU"])

    await variantSelect.selectOption("en-GB")
    await expect(page.locator("html")).toHaveAttribute("lang", "en-GB")

    await variantSelect.selectOption("en-AU")
    await expect(page.locator("html")).toHaveAttribute("lang", "en-AU")
  })

  test("Arabic reveals Modern Standard, Egyptian, and Levantine variants and switches to RTL", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/?theme=dark&locale=en-US")

    await page.getByTestId("language-select").selectOption("ar")
    const variantSelect = page.getByTestId("variant-select")
    await expect(variantSelect).toBeVisible()
    await expect(page.locator("html")).toHaveAttribute("lang", "ar")
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")

    const optionValues = await variantSelect.locator("option").evaluateAll((opts) =>
      opts.map((opt) => (opt as HTMLOptionElement).value)
    )
    expect(optionValues).toEqual(["ar", "ar-EG", "apc"])

    await variantSelect.selectOption("ar-EG")
    await expect(page.locator("html")).toHaveAttribute("lang", "ar-EG")
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")

    await variantSelect.selectOption("apc")
    await expect(page.locator("html")).toHaveAttribute("lang", "apc")
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")
  })

  test("single-variant language hides the second dropdown cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/?theme=dark&locale=en-US")

    await expect(page.getByTestId("variant-select")).toBeVisible()

    await page.getByTestId("language-select").selectOption("ja")
    await expect(page.locator("html")).toHaveAttribute("lang", "ja")
    await expect(page.getByTestId("variant-select")).toBeHidden()
  })

  test("zero horizontal overflow at 320px and 1280px and zero axe-core WCAG 2.1 AA violations", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/?theme=dark&locale=zh-HK")
    await expect(page.getByTestId("variant-select")).toBeVisible()

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    )
    expect(desktopOverflow).toBe(false)
    await expectNoAxeViolations(page)

    await page.setViewportSize({ width: 320, height: 720 })
    await page.waitForTimeout(50)
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    )
    expect(mobileOverflow).toBe(false)
    await expectNoAxeViolations(page)
  })
})
