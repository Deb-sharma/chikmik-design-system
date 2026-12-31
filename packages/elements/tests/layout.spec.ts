import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("Column stacks children in order", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const column = document.createElement("chikmik-column");
    for (const text of ["Filters", "Chart", "Table"]) {
      const node = document.createElement("chikmik-text") as HTMLElement & { text: string };
      node.text = text;
      column.append(node);
    }
    document.querySelector("#root")!.append(column);
  });
  await expect(page.locator("chikmik-column chikmik-text")).toHaveText(["Filters", "Chart", "Table"]);
});

test("Row wraps children in a narrow container", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const root = document.querySelector("#root") as HTMLElement;
    root.style.width = "80px";
    const row = document.createElement("chikmik-row");
    for (const text of ["Region filter", "Period filter"]) {
      const node = document.createElement("chikmik-text") as HTMLElement & { text: string };
      node.text = text;
      row.append(node);
    }
    root.append(row);
  });
  const boxes = await page.locator("chikmik-row chikmik-text").evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect().top),
  );
  expect(boxes[1]).toBeGreaterThan(boxes[0] ?? 0);
});

test("Card renders its child", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const card = document.createElement("chikmik-card");
    const text = document.createElement("chikmik-text") as HTMLElement & { text: string };
    text.text = "Forecast";
    card.append(text);
    document.querySelector("#root")!.append(card);
  });
  await expect(page.locator("chikmik-card")).toContainText("Forecast");
});

test("axe reports no violations for Column, Row, and Card", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const column = document.createElement("chikmik-column");
    const row = document.createElement("chikmik-row");
    const card = document.createElement("chikmik-card");
    const text = document.createElement("chikmik-text") as HTMLElement & { text: string };
    text.text = "Sales";
    card.append(text);
    row.append(card);
    column.append(row);
    document.querySelector("#root")!.append(column);
  });
  const results = await new AxeBuilder({ page }).include("chikmik-column").analyze();
  expect(results.violations).toEqual([]);
});

test("layout visual snapshots in both themes", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const column = document.createElement("chikmik-column");
    const row = document.createElement("chikmik-row");
    const card = document.createElement("chikmik-card");
    const text = document.createElement("chikmik-text") as HTMLElement & { text: string };
    text.text = "Sales";
    card.append(text);
    row.append(card);
    column.append(row);
    document.querySelector("#root")!.append(column);
  });
  await expect(page.locator("chikmik-column")).toHaveScreenshot("layout-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-column")).toHaveScreenshot("layout-dark.png");
});
