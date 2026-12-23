import { expect, test } from "@playwright/test"
import { hasBackdropBlur } from "./helpers"

test.describe("Dialog, Sheet, and Drawer", () => {
  test("Dialog uses .frost, traps focus across full Tab cycle, and restores focus on Escape", async ({ page }) => {
    await page.goto("/?theme=dark")
    const trigger = page.getByTestId("open-dialog")
    await trigger.focus()
    await trigger.click()

    const dialog = page.locator('[data-slot="dialog-content"]')
    await expect(dialog).toBeVisible()
    await expect(dialog).toHaveAttribute("aria-modal", "true")
    expect(await hasBackdropBlur(page, '[data-slot="dialog-content"]')).toBe(true)

    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab")
      const inside = await dialog.evaluate((el) => el.contains(document.activeElement))
      expect(inside).toBe(true)
    }
    await page.keyboard.press("Shift+Tab")
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true)

    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test("Sheet uses .frost, respects RTL logical positioning, and translates close label in Arabic", async ({ page }) => {
    await page.goto("/?theme=dark&locale=ar")
    await page.getByTestId("open-sheet").click()
    const sheet = page.locator('[data-slot="sheet-content"]')
    await expect(sheet).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="sheet-content"]')).toBe(true)

    const closeBtn = sheet.locator('button[aria-label="إغلاق اللوحة"]')
    await expect(closeBtn).toBeVisible()

    // In RTL, side="right" (end-0) anchors to the left edge of the viewport
    const box = await sheet.boundingBox()
    expect(box?.x).toBeLessThan(10)

    await closeBtn.click()
    await expect(sheet).toBeHidden()
  })

  test("Drawer uses .frost, supports drag-to-dismiss gesture, and closes on Escape", async ({ page }) => {
    await page.goto("/?theme=dark")
    const trigger = page.getByTestId("open-drawer")
    await trigger.click()

    const drawer = page.locator('[data-slot="drawer-content"]')
    await expect(drawer).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="drawer-content"]')).toBe(true)

    // Drag down past dismiss threshold
    const handle = drawer.locator('[role="presentation"]').first()
    const box = await handle.boundingBox()
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 160, { steps: 6 })
      await page.mouse.up()
    }
    await expect(drawer).toBeHidden()

    // Reopen and dismiss via Escape
    await trigger.click()
    await expect(drawer).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(drawer).toBeHidden()
  })
})
