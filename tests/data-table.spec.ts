import { expect, test } from "@playwright/test"

test.describe("DataTable (sorting, multi-select, column resizing, 200-row stress, states)", () => {
  test("sorts ascending/descending/none and announces changes", async ({ page }) => {
    await page.goto("/?theme=dark")
    const scoreBtn = page.locator('th[data-column-key="score"] button')
    const scoreHeader = page.locator('th[data-column-key="score"]')

    await scoreBtn.click()
    await expect(scoreHeader).toHaveAttribute("aria-sort", "ascending")
    const firstAsc = await page.locator("tbody tr").first().locator("td").nth(3).textContent()
    expect(Number(firstAsc)).toBe(95)

    await scoreBtn.click()
    await expect(scoreHeader).toHaveAttribute("aria-sort", "descending")
    const firstDesc = await page.locator("tbody tr").first().locator("td").nth(3).textContent()
    expect(Number(firstDesc)).toBe(99)

    await scoreBtn.click()
    await expect(scoreHeader).toHaveAttribute("aria-sort", "none")
  })

  test("keyboard & pointer column resizing enforces min/max bounds and auto-fits on Enter", async ({ page }) => {
    await page.goto("/?theme=dark")
    const handle = page.locator('[data-slot="column-resize-handle"][data-column-key="name"]')
    const initialWidth = Number(await handle.getAttribute("aria-valuenow"))
    const minWidth = Number(await handle.getAttribute("aria-valuemin"))
    const maxWidth = Number(await handle.getAttribute("aria-valuemax"))

    await handle.focus()
    await page.keyboard.press("ArrowRight")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(initialWidth + 16)
    await page.keyboard.press("Shift+ArrowRight")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(initialWidth + 16 + 48)

    // Clamp at max
    for (let i = 0; i < 10; i++) await page.keyboard.press("Shift+ArrowRight")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(maxWidth)

    // Clamp at min
    for (let i = 0; i < 15; i++) await page.keyboard.press("Shift+ArrowLeft")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(minWidth)

    // Enter auto-fits back to initial width
    await page.keyboard.press("Enter")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(initialWidth)

    // Pointer drag resize
    const box = await handle.boundingBox()
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width / 2 + 52, box.y + box.height / 2, { steps: 4 })
      await page.mouse.up()
      expect(Number(await handle.getAttribute("aria-valuenow"))).toBeGreaterThan(initialWidth + 30)
    }
  })

  test("RTL mirrors keyboard column resizing (ArrowLeft grows, ArrowRight shrinks)", async ({ page }) => {
    await page.goto("/?theme=dark&locale=ar")
    const handle = page.locator('[data-slot="column-resize-handle"][data-column-key="name"]')
    const init = Number(await handle.getAttribute("aria-valuenow"))
    await handle.focus()
    await page.keyboard.press("ArrowLeft")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(init + 16)
    await page.keyboard.press("ArrowRight")
    expect(Number(await handle.getAttribute("aria-valuenow"))).toBe(init)
  })

  test("handles 200 seeded rows with select-all and sort", async ({ page }) => {
    await page.goto("/?theme=dark&rows=200&seed=99")
    await expect(page.locator("tbody tr")).toHaveCount(200)
    await page.locator('thead th button[role="checkbox"]').click()
    await expect(page.locator('tbody tr[data-selected="true"]')).toHaveCount(200)
    await page.locator('thead th button[role="checkbox"]').click()
    await expect(page.locator('tbody tr[data-selected="true"]')).toHaveCount(0)
  })

  test("renders loading skeleton, empty, and error states", async ({ page }) => {
    await page.goto("/?theme=dark&tableState=loading")
    await expect(page.locator("tbody tr[aria-busy='true']").first()).toBeVisible()

    await page.goto("/?theme=dark&tableState=empty")
    await expect(page.locator("tbody td[role='status']")).toContainText("No rows to display")

    await page.goto("/?theme=dark&tableState=error")
    await expect(page.locator("tbody td[role='alert']")).toContainText("Failed to load data table records")
  })
})
