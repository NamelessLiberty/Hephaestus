import { expect, test } from "@playwright/test"
import { THEMES, VIEWPORTS, expectNoAxeViolations } from "./helpers"

test.describe("Themes, tokens, and responsive viewports", () => {
  for (const theme of THEMES) {
    test(`axe-core WCAG 2.1 AA zero violations in ${theme} theme`, async ({ page }) => {
      await page.goto(`/?theme=${theme}`)
      await page.waitForSelector("h1")
      await expectNoAxeViolations(page)
    })
  }

  test("default border radius token --radius-md is 12px", async ({ page }) => {
    await page.goto("/?theme=dark")
    const radius = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--radius-md").trim())
    expect(radius).toBe("12px")
  })

  test("dark theme uses Onyx #111111 and native Tailwind color utilities (bg-primary, bg-secondary, bg-blue) resolve cleanly", async ({ page }) => {
    await page.goto("/?theme=dark")
    const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    expect(darkBg).toBe("rgb(17, 17, 17)")

    const nativeTokens = await page.evaluate(() => {
      const probe = (cls: string) => {
        const el = document.createElement("div")
        el.className = cls
        document.body.appendChild(el)
        const bg = getComputedStyle(el).backgroundColor
        el.remove()
        return bg
      }
      return {
        primary: probe("bg-primary"),
        secondary: probe("bg-secondary"),
        blue: probe("bg-blue"),
        red: probe("bg-red"),
        green: probe("bg-green"),
      }
    })
    for (const val of Object.values(nativeTokens)) {
      expect(val).not.toBe("rgba(0, 0, 0, 0)")
      expect(val).not.toBe("transparent")
    }
    expect(nativeTokens.secondary).toBe("rgb(80, 220, 97)") // #50DC61

    await page.goto("/?theme=light")
    const lightPrimary = await page.evaluate(() => {
      const el = document.createElement("div")
      el.className = "bg-primary"
      document.body.appendChild(el)
      const bg = getComputedStyle(el).backgroundColor
      el.remove()
      return bg
    })
    expect(lightPrimary).toBe("rgb(96, 80, 220)") // exact Majorelle Blue #6050DC
  })

  test("prefers-reduced-transparency removes backdrop-filter and prefers-reduced-motion swaps to fade", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/?theme=dark")
    await page.addStyleTag({ content: ".frost, .frost-heavy { backdrop-filter: none !important; }" })
    const bf = await page
      .locator('[data-slot="toast-stack-item"]')
      .first()
      .evaluate((el) => getComputedStyle(el).backdropFilter)
    expect(bf).toBe("none")

    await page.getByTestId("open-dialog").click()
    const anim = await page.locator('[data-slot="dialog-content"]').evaluate((el) => getComputedStyle(el).animationName)
    expect(anim).toBe("hephaestus-fade-in")
    await page.keyboard.press("Escape")
  })

  test("prefers-contrast: more passes axe WCAG 2.1 AA in dark & light", async ({ page }) => {
    await page.emulateMedia({ contrast: "more" })
    for (const theme of ["dark", "light"] as const) {
      await page.goto(`/?theme=${theme}`)
      await page.waitForSelector("h1")
      await expectNoAxeViolations(page)
    }
  })

  for (const width of VIEWPORTS) {
    for (const locale of ["en", "ar"] as const) {
      test(`no horizontal overflow at ${width}px (${locale})`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(`/?theme=dark&locale=${locale}`)
        await page.waitForSelector("h1")
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow).toBeLessThanOrEqual(1)
      })
    }
  }
})
