import { expect, test } from "@playwright/test"

test.describe("MultiSelectList (keyboard, pointer, and 120-item stress with disabled items)", () => {
  test("supports Space, Shift+Arrow range, Ctrl+A, and Escape", async ({ page }) => {
    await page.goto("/?theme=dark")
    const options = page.locator('[data-slot="multi-select-list"] [role="option"]')
    await options.first().focus()
    await page.keyboard.press("Space")
    await expect(options.first()).toHaveAttribute("aria-selected", "true")

    await page.keyboard.press("Shift+ArrowDown")
    await page.keyboard.press("Shift+ArrowDown")
    await expect(options.nth(0)).toHaveAttribute("aria-selected", "true")
    await expect(options.nth(1)).toHaveAttribute("aria-selected", "true")
    await expect(options.nth(2)).toHaveAttribute("aria-selected", "true")

    await page.keyboard.press("ControlOrMeta+a")
    for (let i = 0; i < 4; i++) {
      await expect(options.nth(i)).toHaveAttribute("aria-selected", "true")
    }

    await page.keyboard.press("Escape")
    for (let i = 0; i < 4; i++) {
      await expect(options.nth(i)).toHaveAttribute("aria-selected", "false")
    }
  })

  test("handles 120 seeded options with random disabled items (Ctrl+A skips disabled)", async ({ page }) => {
    await page.goto("/?theme=dark&options=120&seed=1337")
    const listbox = page.locator('[data-slot="multi-select-list"]')
    const allOptions = listbox.locator('[role="option"]')
    const enabledOptions = listbox.locator('[role="option"]:not([aria-disabled="true"])')
    const disabledOptions = listbox.locator('[role="option"][aria-disabled="true"]')

    await expect(allOptions).toHaveCount(120)
    const enabledCount = await enabledOptions.count()
    const disabledCount = await disabledOptions.count()
    expect(disabledCount).toBeGreaterThan(0)
    expect(enabledCount + disabledCount).toBe(120)

    await enabledOptions.first().focus()
    await page.keyboard.press("ControlOrMeta+a")
    await expect(listbox.locator('[role="option"][aria-selected="true"]')).toHaveCount(enabledCount)
    await expect(disabledOptions.locator('[aria-selected="true"]')).toHaveCount(0)

    // Shift+Click range selection works across arbitrary enabled indices
    await page.keyboard.press("Escape")
    await enabledOptions.nth(1).click()
    await enabledOptions.nth(5).click({ modifiers: ["Shift"] })
    const selectedCount = await listbox.locator('[role="option"][aria-selected="true"]').count()
    expect(selectedCount).toBeGreaterThanOrEqual(4)
  })
})
