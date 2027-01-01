import { expect, test } from "@playwright/test";

const sales = {
  components: [
    { id: "root", component: "Column", children: ["title", "filters", "chartCard", "tableCard"] },
    { id: "title", component: "Text", text: "Sales" },
    { id: "filters", component: "Row", children: ["region"] },
    {
      id: "region",
      component: "Select",
      label: "Region",
      value: { "@path": "/filters/region" },
      options: { "@path": "/filters/regionOptions" },
    },
    { id: "chartCard", component: "Card", child: "chart" },
    {
      id: "chart",
      component: "ForecastChart",
      title: "Sales forecast",
      actuals: { "@path": "/chart/actuals" },
      prediction: { "@path": "/chart/prediction" },
      lower: { "@path": "/chart/lower" },
      upper: { "@path": "/chart/upper" },
    },
    { id: "tableCard", component: "Card", child: "table" },
    {
      id: "table",
      component: "DataTable",
      label: "Monthly sales",
      columns: { "@path": "/table/columns" },
      rows: { "@path": "/table/rows" },
    },
  ],
  dataModel: {
    filters: {
      region: "emea",
      regionOptions: [{ value: "emea", label: "EMEA" }],
    },
    chart: {
      actuals: [{ x: "Jul", y: 10 }],
      prediction: [{ x: "Jan", y: 12 }],
      lower: [{ x: "Jan", y: 9 }],
      upper: [{ x: "Jan", y: 15 }],
    },
    table: {
      columns: [{ key: "month", label: "Month" }],
      rows: [{ month: "Jul" }],
    },
  },
};

const replacement = {
  components: [
    { id: "root", component: "Column", children: ["title"] },
    { id: "title", component: "Text", text: "Updated sales" },
  ],
  dataModel: {},
};

test("mountSurface renders a valid sales payload and replaces the previous tree", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.mountSurface === "function");
  await page.evaluate((payload) => {
    window.mountSurface(document.querySelector("#root") as HTMLElement, payload, { theme: "dark" });
  }, sales);
  await expect(page.locator("#root")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("chikmik-select")).toBeVisible();
  await expect(page.locator("chikmik-forecast-chart")).toContainText("Sales forecast");
  await expect(page.locator("chikmik-data-table")).toContainText("Jul");

  await page.evaluate((payload) => {
    window.mountSurface(document.querySelector("#root") as HTMLElement, payload);
  }, replacement);
  await expect(page.locator("#root")).toContainText("Updated sales");
  await expect(page.locator("chikmik-forecast-chart")).toHaveCount(0);
});

test("mountSurface rejects an invalid payload without rendering it", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.mountSurface === "function");
  await page.evaluate((payload) => {
    window.mountSurface(document.querySelector("#root") as HTMLElement, payload);
  }, sales);
  await expect(page.locator("chikmik-column")).toHaveCount(1);

  const result = await page.evaluate(() =>
    window.mountSurface(document.querySelector("#root") as HTMLElement, {
      components: [{ id: "tile", component: "Sparkline", label: "Sales" }],
      dataModel: {},
    }),
  );
  expect(result.ok).toBe(false);
  if (!result.ok) {
    expect(result.errors.some((error) => error.message.includes("Sparkline"))).toBe(true);
  }
  await expect(page.locator("#root")).toBeEmpty();
  await expect(page.locator("chikmik-column")).toHaveCount(0);
});

declare global {
  interface Window {
    mountSurface: (
      host: HTMLElement,
      payload: unknown,
      options?: { theme?: "light" | "dark" },
    ) => { ok: true } | { ok: false; errors: Array<{ path: string; message: string }> };
  }
}
