import { expect, test } from "@playwright/test"
import { hasBackdropBlur } from "./helpers"

test.describe("Select, Combobox, and Command (including large option sets)", () => {
  test("Select renders 150 options inside .frost listbox with keyboard navigation", async ({ page }) => {
    await page.goto("/?theme=dark&options=150")
    await page.getByTestId("open-select").click()
    const listbox = page.locator('[data-slot="select-content"]')
    await expect(listbox).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="select-content"]')).toBe(true)

    const options = listbox.locator('[role="option"]')
    await expect(options).toHaveCount(150)

    // Jump to last option via End, then select it with Enter
    await page.keyboard.press("End")
    await expect(options.last()).toBeFocused()
    await page.keyboard.press("Home")
    await expect(options.first()).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await expect(options.nth(2)).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(listbox).toBeHidden()
    await expect(page.getByTestId("open-select")).toContainText("Choice 3")
  })

  test("Combobox filters 150 options, shows empty state on no match, and uses .frost", async ({ page }) => {
    await page.goto("/?theme=dark&options=150")
    const input = page.locator("#demo-combobox")
    await input.click()
    const content = page.locator('[data-slot="combobox-content"]')
    await expect(content).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="combobox-content"]')).toBe(true)
    await expect(content.locator('[role="option"]')).toHaveCount(150)

    await input.fill("Choice 149")
    await expect(content.locator('[role="option"]')).toHaveCount(1)

    await input.fill("___nonexistent___")
    await expect(content.locator('[data-slot="combobox-empty"]')).toBeVisible()

    await page.keyboard.press("Escape")
    await expect(content).toBeHidden()
  })

  test("Command handles 150 commands with live filtering, empty state, and .frost", async ({ page }) => {
    await page.goto("/?theme=dark&options=150")
    const command = page.locator('[data-slot="command"]')
    expect(await hasBackdropBlur(page, '[data-slot="command"]')).toBe(true)
    const input = page.locator('[data-slot="command-input"]')
    await expect(command.locator('[role="option"]')).toHaveCount(150)

    await input.fill("Choice 42")
    await expect(command.locator('[role="option"]')).toHaveCount(1)
    await input.fill("no-such-command-xyz")
    await expect(command.locator('[data-slot="command-empty"]')).toBeVisible()
  })
})
