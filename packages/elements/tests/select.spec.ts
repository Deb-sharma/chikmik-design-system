import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const root = document.querySelector("#root")!;
    const select = document.createElement("chikmik-select") as HTMLElement & {
      label: string;
      value: string;
      options: Array<{ value: string; label: string }>;
    };
    select.label = "Region";
    select.value = "emea";
    select.options = [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ];
    root.append(select);
  });
  await page.locator("chikmik-select select").waitFor();
});

test("host sets Select options and value through properties", async ({ page }) => {
  const select = page.locator("chikmik-select");
  await expect(select.locator("select")).toHaveValue("emea");
  await expect(select.locator("option")).toHaveCount(2);
});

test("keyboard changes Select value and emits change", async ({ page }) => {
  const changed = page.evaluate(() => {
    return new Promise<string>((resolve) => {
      document.querySelector("chikmik-select")!.addEventListener("change", (event) => {
        resolve((event as CustomEvent<{ value: string }>).detail.value);
      });
    });
  });
  await page.locator("chikmik-select select").focus();
  await page.keyboard.press("a");
  await expect(page.locator("chikmik-select select")).toHaveValue("amer");
  await expect(changed).resolves.toBe("amer");
});

test("axe reports no violations for labelled Select", async ({ page }) => {
  const results = await new AxeBuilder({ page }).include("chikmik-select").analyze();
  expect(results.violations).toEqual([]);
});

test("Select visual snapshots in both themes", async ({ page }) => {
  await expect(page.locator("chikmik-select")).toHaveScreenshot("select-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-select")).toHaveScreenshot("select-dark.png");
});
