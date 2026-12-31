import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const mock = {
  actuals: [
    { x: "Jan", y: 10 },
    { x: "Feb", y: 12 },
  ],
  prediction: [{ x: "Mar", y: 14 }],
  lower: [{ x: "Mar", y: 11 }],
  upper: [{ x: "Mar", y: 17 }],
};

async function mount(page: import("@playwright/test").Page, state = "ready") {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(
    ({ mock, state }) => {
      const chart = document.createElement("chikmik-forecast-chart") as HTMLElement & {
        title: string;
        state: string;
        actuals: typeof mock.actuals;
        prediction: typeof mock.prediction;
        lower: typeof mock.lower;
        upper: typeof mock.upper;
      };
      chart.title = "Sales";
      chart.state = state;
      chart.actuals = mock.actuals;
      chart.prediction = mock.prediction;
      chart.lower = mock.lower;
      chart.upper = mock.upper;
      document.querySelector("#root")!.append(chart);
    },
    { mock, state },
  );
}

test("insufficient-history does not draw a prediction band", async ({ page }) => {
  await mount(page, "insufficient-history");
  await expect(page.getByText("Insufficient history for a prediction")).toBeVisible();
  await page.getByRole("button", { name: "Show table" }).click();
  await expect(page.locator("th", { hasText: "Prediction" })).toHaveCount(0);
});

test("table view shows the same series values", async ({ page }) => {
  await mount(page);
  await page.getByRole("button", { name: "Show table" }).click();
  await expect(page.locator("table")).toContainText("Jan");
  await expect(page.locator("table")).toContainText("14");
});

test("theme change and resize keep the chart mounted", async ({ page }) => {
  await mount(page);
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await page.setViewportSize({ width: 480, height: 640 });
  await expect(page.locator("chikmik-forecast-chart .chart")).toBeVisible();
});

test("axe reports no violations for ForecastChart", async ({ page }) => {
  await mount(page);
  const results = await new AxeBuilder({ page }).include("chikmik-forecast-chart").analyze();
  expect(results.violations).toEqual([]);
});

test("ForecastChart visual snapshots in both themes", async ({ page }) => {
  await mount(page);
  await expect(page.locator("chikmik-forecast-chart")).toHaveScreenshot("forecast-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-forecast-chart")).toHaveScreenshot("forecast-dark.png");
});
