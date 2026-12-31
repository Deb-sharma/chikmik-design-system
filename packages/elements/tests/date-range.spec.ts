import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const root = document.querySelector("#root")!;
    const range = document.createElement("chikmik-date-range") as HTMLElement & {
      label: string;
      start: string;
      end: string;
    };
    range.label = "Period";
    range.start = "2026-07-01";
    range.end = "2026-12-31";
    root.append(range);
  });
  await page.locator("chikmik-date-range input").first().waitFor();
});

test("host sets and reads a date range", async ({ page }) => {
  const values = await page.evaluate(() => {
    const range = document.querySelector("chikmik-date-range") as HTMLElement & {
      start: string;
      end: string;
    };
    return { start: range.start, end: range.end };
  });
  expect(values).toEqual({ start: "2026-07-01", end: "2026-12-31" });
  await expect(page.locator("chikmik-date-range input").nth(0)).toHaveValue("2026-07-01");
  await expect(page.locator("chikmik-date-range input").nth(1)).toHaveValue("2026-12-31");
});

test("keyboard can change the start date", async ({ page }) => {
  const start = page.locator("chikmik-date-range input").nth(0);
  await start.focus();
  await page.keyboard.press("ArrowUp");
  await expect(start).not.toHaveValue("2026-07-01");
  const next = await start.inputValue();
  const hostStart = await page.evaluate(() => {
    return (document.querySelector("chikmik-date-range") as HTMLElement & { start: string }).start;
  });
  expect(hostStart).toBe(next);
});

test("axe reports no violations for DateRange", async ({ page }) => {
  const results = await new AxeBuilder({ page }).include("chikmik-date-range").analyze();
  expect(results.violations).toEqual([]);
});

test("DateRange visual snapshots in both themes", async ({ page }) => {
  await expect(page.locator("chikmik-date-range")).toHaveScreenshot("date-range-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-date-range")).toHaveScreenshot("date-range-dark.png");
});
