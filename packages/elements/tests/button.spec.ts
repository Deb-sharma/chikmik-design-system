import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const button = document.createElement("chikmik-button") as HTMLElement & { label: string };
    button.label = "Apply";
    document.querySelector("#root")!.append(button);
  });
  await page.locator("chikmik-button button").waitFor();
});

test("keyboard activates Button and emits click", async ({ page }) => {
  const clicked = page.evaluate(() => {
    return new Promise<string>((resolve) => {
      document.querySelector("chikmik-button")!.addEventListener("click", (event) => {
        resolve((event as unknown as CustomEvent<{ label: string }>).detail.label);
      });
    });
  });
  await page.locator("chikmik-button button").focus();
  await page.keyboard.press("Enter");
  await expect(clicked).resolves.toBe("Apply");
});

test("axe reports no violations for labelled Button", async ({ page }) => {
  const results = await new AxeBuilder({ page }).include("chikmik-button").analyze();
  expect(results.violations).toEqual([]);
});

test("Button visual snapshots in both themes", async ({ page }) => {
  await expect(page.locator("chikmik-button")).toHaveScreenshot("button-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-button")).toHaveScreenshot("button-dark.png");
});
