import { expect, test } from "@playwright/test"

test.describe("Accessible Drag and Drop (DragLift)", () => {
  test("keyboard lift, move (with Shift large step), drop, and Escape cancel with live announcements", async ({ page }) => {
    await page.goto("/?theme=dark")
    const card = page.getByTestId("drag-card")
    const live = page.getByTestId("drag-section").locator('[data-slot="live-region-polite"]').first()

    await card.focus()
    await page.keyboard.press("Space")
    await expect(card).toHaveAttribute("data-lifted", "true")
    await expect(live).toContainText(/Picked up Alpha card/i)

    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("Shift+ArrowDown")
    const moved = await card.evaluate((el) => el.style.transform)
    expect(moved).toContain("24px")
    expect(moved).toContain("58px") // 64px - 6px liftOffset

    // Escape restores exact starting position
    await page.keyboard.press("Escape")
    await expect(card).toHaveAttribute("data-lifted", "false")
    expect(await card.evaluate((el) => el.style.transform)).toContain("0px, 0px")

    // Lift, move, drop commits new position
    await page.keyboard.press("Enter")
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("Enter")
    await expect(card).toContainText("Drops: 1")
  })

  test("RTL mirrors keyboard horizontal movement", async ({ page }) => {
    await page.goto("/?theme=dark&locale=ar")
    const card = page.getByTestId("drag-card")
    await card.focus()
    await page.keyboard.press("Space")
    await page.keyboard.press("ArrowLeft")
    // In RTL, ArrowLeft moves positive X (+24px)
    expect(await card.evaluate((el) => el.style.transform)).toContain("24px")
    await page.keyboard.press("Escape")
  })

  test("disabled DragLift ignores pointer and keyboard drag", async ({ page }) => {
    await page.goto("/?theme=dark")
    const disabled = page.getByTestId("drag-card-disabled")
    await expect(disabled).toHaveAttribute("aria-disabled", "true")
    await disabled.dispatchEvent("keydown", { key: "Space" })
    await expect(disabled).toHaveAttribute("data-lifted", "false")
  })

  test("pointer dragging tracks 1:1 with cursor movement", async ({ page }) => {
    await page.goto("/?theme=dark")
    const card = page.getByTestId("drag-card")
    await card.scrollIntoViewIfNeeded()
    const box = await card.boundingBox()
    expect(box).not.toBeNull()
    if (box) {
      await page.mouse.move(box.x + 20, box.y + 20)
      await page.mouse.down()
      await page.mouse.move(box.x + 100, box.y + 60, { steps: 5 })
      await expect(card).toHaveAttribute("data-lifted", "true")
      const transform = await card.evaluate((el) => el.style.transform)
      expect(transform).toContain("80px")
      await page.mouse.up()
      await expect(card).toContainText("Drops: 1")
    }
  })
})
