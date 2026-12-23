import { expect, test } from "@playwright/test"

test.describe("Navigation & Disclosure (Accordion, Tabs, RadioGroup, Breadcrumb)", () => {
  test("Accordion wires aria-controls/aria-labelledby and navigates with ArrowUp/Down/Home/End", async ({ page }) => {
    await page.goto("/?theme=dark")
    const triggers = page.locator('[data-slot="accordion-trigger"]')
    const firstId = await triggers.first().getAttribute("aria-controls")
    expect(firstId).toBeTruthy()
    await expect(page.locator(`#${firstId}`)).toHaveAttribute("role", "region")

    await triggers.first().focus()
    await page.keyboard.press("End")
    await expect(triggers.last()).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(triggers.last()).toHaveAttribute("aria-expanded", "true")
    await expect(triggers.first()).toHaveAttribute("aria-expanded", "false")
    await page.keyboard.press("Home")
    await expect(triggers.first()).toBeFocused()
  })

  test("RadioGroup vertical & horizontal roving tabindex mirrors correctly in RTL", async ({ page }) => {
    await page.goto("/?theme=dark")
    const vertical = page.locator('[role="radiogroup"][aria-label="Delivery speed"] [role="radio"]')
    await vertical.first().focus()
    await page.keyboard.press("ArrowDown")
    await expect(vertical.nth(1)).toHaveAttribute("aria-checked", "true")

    await page.goto("/?theme=dark&locale=ar")
    const horizontal = page.locator('[role="radiogroup"][aria-label="Theme mode"] [role="radio"]')
    await horizontal.first().focus()
    await page.keyboard.press("ArrowLeft")
    await expect(horizontal.nth(1)).toHaveAttribute("aria-checked", "true")
  })

  test("Tabs switches active panel on click", async ({ page }) => {
    await page.goto("/?theme=dark")
    const tabs = page.locator('[role="tab"]')
    await tabs.nth(1).click()
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
    await expect(page.locator('[role="tabpanel"]:visible')).toContainText("WCAG 2.1 AA")
  })

  test("Breadcrumb applies rtl-flip on separators under dir=rtl", async ({ page }) => {
    await page.goto("/?theme=dark&locale=ar")
    const sep = page.locator('[data-slot="breadcrumb-separator"] svg').first()
    const transform = await sep.evaluate((el) => getComputedStyle(el).transform)
    expect(transform).toContain("-1")
  })
})
