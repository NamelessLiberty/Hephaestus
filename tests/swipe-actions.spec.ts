import { expect, test } from "@playwright/test"

test.describe("SwipeActions (LTR & RTL pointer gestures)", () => {
  test("swiping right reveals leading action tray and full swipe triggers archive", async ({ page }) => {
    await page.goto("/?theme=dark")
    const row = page.getByTestId("swipe-row")
    await row.scrollIntoViewIfNeeded()
    const box = await row.boundingBox()
    expect(box).not.toBeNull()
    if (box) {
      await page.mouse.move(box.x + 20, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width - 5, box.y + box.height / 2, { steps: 10 })
      await page.mouse.up()
      await expect(page.getByTestId("swipe-status")).toContainText("archive")
    }
  })

  test("swiping left triggers delete action", async ({ page }) => {
    await page.goto("/?theme=dark")
    const row = page.getByTestId("swipe-row")
    await row.scrollIntoViewIfNeeded()
    const box = await row.boundingBox()
    expect(box).not.toBeNull()
    if (box) {
      await page.mouse.move(box.x + box.width - 20, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + 5, box.y + box.height / 2, { steps: 10 })
      await page.mouse.up()
      await expect(page.getByTestId("swipe-status")).toContainText("delete")
    }
  })
})
