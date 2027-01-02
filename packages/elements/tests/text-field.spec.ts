import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const field = document.createElement("chikmik-text-field") as HTMLElement & {
      label: string;
      value: string;
      name: string;
    };
    field.label = "Account name";
    field.name = "account";
    field.value = "Northwind";
    document.querySelector("#root")!.append(field);
  });
  await page.locator("chikmik-text-field input").waitFor();
});

test("host sets TextField value through properties", async ({ page }) => {
  await expect(page.locator("chikmik-text-field input")).toHaveValue("Northwind");
});

test("keyboard changes TextField value and emits change", async ({ page }) => {
  const changed = page.evaluate(() => {
    return new Promise<string>((resolve) => {
      document.querySelector("chikmik-text-field")!.addEventListener("change", (event) => {
        resolve((event as CustomEvent<{ value: string }>).detail.value);
      });
    });
  });
  await page.locator("chikmik-text-field input").fill("Contoso");
  await expect(changed).resolves.toBe("Contoso");
});

test("axe reports no violations for labelled TextField", async ({ page }) => {
  const results = await new AxeBuilder({ page }).include("chikmik-text-field").analyze();
  expect(results.violations).toEqual([]);
});

test("TextField visual snapshots in both themes", async ({ page }) => {
  await expect(page.locator("chikmik-text-field")).toHaveScreenshot("text-field-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-text-field")).toHaveScreenshot("text-field-dark.png");
});
