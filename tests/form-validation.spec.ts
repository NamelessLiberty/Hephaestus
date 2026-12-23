import { expect, test } from "@playwright/test"

test.describe("Form validation, PasswordInput, Checkbox, Switch, and NativeSelect", () => {
  test("shows inline errors, error summary, focuses first invalid, and lets summary jump to fields", async ({ page }) => {
    await page.goto("/?theme=dark")
    await page.getByTestId("submit-form").click()

    const summary = page.locator('[data-slot="form-error-summary"]')
    await expect(summary).toBeVisible()
    await expect(page.locator("#form-email")).toHaveAttribute("aria-invalid", "true")
    await expect(page.locator("#form-email")).toBeFocused()

    // Click username error link inside summary to jump focus
    await summary.locator("button", { hasText: /username/i }).click()
    await expect(page.locator("#form-username")).toBeFocused()
  })

  test("runs custom async validator and accepts valid submission", async ({ page }) => {
    await page.goto("/?theme=dark&asyncValidation=1")
    await page.locator("#form-email").fill("grace@example.com")
    await page.locator("#form-username").fill("taken")
    await page.getByTestId("submit-form").click()

    await expect(page.locator('[data-slot="form-field-error"]')).toContainText("already taken")

    await page.locator("#form-username").fill("gracehopper")
    await page.getByTestId("submit-form").click()
    await expect(page.getByTestId("form-success")).toContainText("grace@example.com")
  })

  test("PasswordInput toggles visibility with keyboard-accessible button and updates aria-pressed", async ({ page }) => {
    await page.goto("/?theme=dark")
    const pw = page.locator("#form-password")
    const toggle = page.locator('button[aria-label="Show password"]')
    await expect(pw).toHaveAttribute("type", "password")
    await toggle.click()
    await expect(pw).toHaveAttribute("type", "text")
    await expect(page.locator('button[aria-label="Hide password"]')).toHaveAttribute("aria-pressed", "true")
  })

  test("renders localized Arabic validation messages automatically via lazy-loaded locale JSON", async ({ page }) => {
    await page.goto("/?theme=dark&locale=ar")
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")
    await page.getByTestId("submit-form").click()
    await expect(page.locator('[data-slot="form-error-summary"]')).toContainText("يرجى إصلاح")
    await expect(page.locator('[data-slot="form-field-error"]').first()).toContainText("مطلوب")
  })
})
