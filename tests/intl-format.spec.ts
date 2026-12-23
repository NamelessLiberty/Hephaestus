import { expect, test } from "@playwright/test"
import { CALENDAR_SYSTEMS, NUMBERING_SYSTEMS, NUMBER_FORMAT_STYLES } from "../src/lib/intl-format"

const THEMES = [
  "dark",
  "light",
  "amoled",
  "catppuccin-mocha",
  "catppuccin-latte",
  "tokyo-night",
  "nord",
  "dracula",
  "sepia",
  "snow-storm",
] as const

test.describe("Intl Formatting — Numbers, Numbering Systems & 13 Calendars", () => {
  test("renders decimal, percent, currency, and unit formats", async ({ page }) => {
    await page.goto("/?locale=en-US&currency=USD&unit=kilometer")

    for (const style of NUMBER_FORMAT_STYLES) {
      const locator = page.getByTestId(`intl-format-${style}`)
      await expect(locator).toBeVisible()
    }

    await expect(page.getByTestId("intl-format-decimal")).toContainText("12,345.67")
    await expect(page.getByTestId("intl-format-percent")).toContainText("64%")
    await expect(page.getByTestId("intl-format-currency")).toContainText("$12,345.67")
    await expect(page.getByTestId("intl-format-unit")).toContainText("12,345.67 km")
  })

  test("renders all 5 numbering systems (latn, arab, hanidec, deva, beng)", async ({ page }) => {
    await page.goto("/?locale=en-US")

    for (const ns of NUMBERING_SYSTEMS) {
      await expect(page.getByTestId(`intl-nu-${ns.id}`)).toBeVisible()
    }

    await expect(page.getByTestId("intl-nu-latn")).toContainText("12,345")
    await expect(page.getByTestId("intl-nu-arab")).toContainText("١٢")
    await expect(page.getByTestId("intl-nu-hanidec")).toContainText("一二")
    await expect(page.getByTestId("intl-nu-deva")).toContainText("१२")
    await expect(page.getByTestId("intl-nu-beng")).toContainText("১২")
  })

  test("renders all 13 calendar systems matching preferred + other list", async ({ page }) => {
    await page.goto("/?locale=en-US")

    expect(CALENDAR_SYSTEMS).toHaveLength(13)
    for (const cal of CALENDAR_SYSTEMS) {
      const row = page.getByTestId(`intl-ca-${cal.id}`)
      await expect(row).toBeVisible()
      const text = (await row.textContent()) ?? ""
      expect(text.length).toBeGreaterThan(cal.id.length + 2)
    }
  })

  test("Calendar component honors calendarSystem and numberingSystem", async ({ page }) => {
    await page.goto("/?locale=en-US&calendar=persian&numberingSystem=arab")
    const cal = page.getByTestId("intl-calendar")
    await expect(cal).toHaveAttribute("data-calendar", "persian")
    await expect(cal).toHaveAttribute("data-numbering-system", "arab")
    await expect(cal).toContainText("١")
    await expect(cal).toContainText("١٤٠٥")
  })

  test("Calendar renders Hebrew, Japanese, Buddhist, and Islamic Umm al-Qura", async ({ page }) => {
    for (const [id, expected] of [
      ["hebrew", "5787"],
      ["japanese", "Reiwa"],
      ["buddhist", "2569"],
      ["islamic-umalqura", "1448"],
    ] as const) {
      await page.goto(`/?locale=en-US&calendar=${id}`)
      const cal = page.getByTestId("intl-calendar")
      await expect(cal).toHaveAttribute("data-calendar", id)
      await expect(cal).toContainText(expected)
    }
  })
})

test.describe("Soft Hairline Borders & Translucent Frost Glass", () => {
  test("dialog uses noticeable blur and translucent frost alpha across themes", async ({ page }) => {
    for (const theme of THEMES) {
      await page.goto(`/?theme=${theme}`)
      await page.getByTestId("open-dialog").click()
      const dialog = page.getByRole("dialog")
      await expect(dialog).toBeVisible()

      const metrics = await dialog.evaluate((el) => {
        const cs = getComputedStyle(el)
        const rootCs = getComputedStyle(document.documentElement)
        return {
          backdropFilter: cs.backdropFilter,
          bgColor: cs.backgroundColor,
          frostBgVar: rootCs.getPropertyValue("--frost-bg").trim(),
          borderVar: rootCs.getPropertyValue("--border").trim(),
        }
      })

      expect(metrics.backdropFilter).toContain("blur(")
      expect(metrics.backdropFilter).toContain("saturate(")

      const alphaMatch = metrics.bgColor.match(/rgba?\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)|oklch\([^/]+\/\s*([\d.]+)\)/)
      if (alphaMatch) {
        const alpha = Number(alphaMatch[1] ?? alphaMatch[2])
        expect(alpha).toBeLessThan(0.75)
      }

      await page.keyboard.press("Escape")
    }
  })

  test("reduced transparency replaces frost blur with solid backing", async ({ page }) => {
    const cdp = await page.context().newCDPSession(page)
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
    })
    await page.goto("/?theme=dark")
    await page.getByTestId("open-dialog").click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()

    const styles = await dialog.evaluate((el) => {
      const cs = getComputedStyle(el)
      return {
        backdropFilter: cs.backdropFilter,
        animationName: cs.animationName,
        bgColor: cs.backgroundColor,
      }
    })
    expect(styles.backdropFilter).toBe("none")
    expect(styles.animationName).toBe("hephaestus-fade-in")
    expect(styles.bgColor).toBe("rgb(24, 24, 24)") // #181818 --frost-bg-solid
  })
})
