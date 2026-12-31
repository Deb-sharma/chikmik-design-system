import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("Text renders host content as text", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const text = document.createElement("chikmik-text") as HTMLElement & { text: string };
    text.text = "<b>Sales</b>";
    document.querySelector("#root")!.append(text);
  });
  await expect(page.locator("chikmik-text")).toHaveText("<b>Sales</b>");
  await expect(page.locator("chikmik-text b")).toHaveCount(0);
});

test("axe reports no violations for Text", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const text = document.createElement("chikmik-text") as HTMLElement & { text: string };
    text.text = "Sales";
    document.querySelector("#root")!.append(text);
  });
  const results = await new AxeBuilder({ page }).include("chikmik-text").analyze();
  expect(results.violations).toEqual([]);
});

test("Text visual snapshots in both themes", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const text = document.createElement("chikmik-text") as HTMLElement & { text: string };
    text.text = "Sales";
    document.querySelector("#root")!.append(text);
  });
  await expect(page.locator("chikmik-text")).toHaveScreenshot("text-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-text")).toHaveScreenshot("text-dark.png");
});
