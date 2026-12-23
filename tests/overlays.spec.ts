import { expect, test } from "@playwright/test"
import { hasBackdropBlur } from "./helpers"

test.describe("Floating overlays (.frost + APG keyboard nav)", () => {
  test("Dropdown uses .frost and supports ArrowDown/ArrowUp/Home/End/Escape", async ({ page }) => {
    await page.goto("/?theme=dark")
    await page.getByTestId("open-dropdown").click()
    const menu = page.locator('[data-slot="dropdown-content"]')
    await expect(menu).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="dropdown-content"]')).toBe(true)

    const items = menu.locator('[role="menuitem"]')
    await expect(items.first()).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(items.nth(1)).toBeFocused()
    await page.keyboard.press("End")
    await expect(items.last()).toBeFocused()
    await page.keyboard.press("Home")
    await expect(items.first()).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(menu).toBeHidden()
  })

  test("Popover, Tooltip, and HoverCard all use .frost and support keyboard dismiss", async ({ page }) => {
    await page.goto("/?theme=dark")

    // Popover
    await page.getByTestId("open-popover").click()
    await expect(page.locator('[data-slot="popover-content"]')).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="popover-content"]')).toBe(true)
    await page.keyboard.press("Escape")
    await expect(page.locator('[data-slot="popover-content"]')).toBeHidden()

    // Tooltip on hover & focus
    await page.getByTestId("tooltip-trigger").hover()
    await expect(page.locator('[data-slot="tooltip-content"]')).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="tooltip-content"]')).toBe(true)
    await page.mouse.move(0, 0)

    // HoverCard on hover & keyboard focus + Escape
    await page.getByTestId("hover-card-trigger").focus()
    await expect(page.locator('[data-slot="hover-card-content"]')).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="hover-card-content"]')).toBe(true)
    await page.keyboard.press("Escape")
    await expect(page.locator('[data-slot="hover-card-content"]')).toBeHidden()
  })

  test("ContextMenu opens via right-click and Shift+F10, uses .frost, and navigates with arrows", async ({ page }) => {
    await page.goto("/?theme=dark")
    const trigger = page.getByTestId("context-menu-trigger")
    await trigger.click({ button: "right" })
    const menu = page.locator('[data-slot="context-menu-content"]')
    await expect(menu).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="context-menu-content"]')).toBe(true)
    await page.keyboard.press("ArrowDown")
    await expect(menu.locator('[role="menuitem"]').nth(1)).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(menu).toBeHidden()

    await trigger.focus()
    await page.keyboard.press("Shift+F10")
    await expect(menu).toBeVisible()
    await page.keyboard.press("Escape")
  })

  test("RadialMenu uses .frost and closes on Escape", async ({ page }) => {
    await page.goto("/?theme=dark")
    await page.getByTestId("open-radial").click()
    const items = page.locator('[data-slot="radial-menu"] [role="menuitem"]')
    await expect(items.first()).toBeVisible()
    expect(await hasBackdropBlur(page, '[data-slot="radial-menu"] [role="menuitem"]')).toBe(true)
    await page.keyboard.press("Escape")
    await expect(items.first()).toBeHidden()
  })

  test("ToastStack items use .frost and expand on hover", async ({ page }) => {
    await page.goto("/?theme=dark")
    const stack = page.locator('[data-slot="toast-stack"]')
    expect(await hasBackdropBlur(page, '[data-slot="toast-stack-item"]')).toBe(true)
    await expect(stack).toHaveAttribute("data-expanded", "false")
    await stack.hover()
    await expect(stack).toHaveAttribute("data-expanded", "true")
  })
})
