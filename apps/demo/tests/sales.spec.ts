import { expect, test } from "@playwright/test";

test("default sales page renders filters, chart, and table", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Sales console" })).toBeVisible();
  await expect(page.locator("chikmik-select")).toBeVisible();
  await expect(page.locator("chikmik-date-range")).toBeVisible();
  await expect(page.locator("chikmik-forecast-chart")).toContainText("Sales forecast");
  await expect(page.locator("chikmik-data-table")).toContainText("Jul");
});

test("recorded loading, empty, error, and invalid states are reachable", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Loading" }).click();
  await expect(page.getByText("Loading table")).toBeVisible();
  await page.getByRole("button", { name: "Empty" }).click();
  await expect(page.getByText("No rows")).toBeVisible();
  await page.getByRole("button", { name: "Error" }).click();
  await expect(page.getByText("Table unavailable", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Invalid" }).click();
  await expect(page.locator("#errors")).toContainText("Sparkline");
  await expect(page.locator("chikmik-column")).toHaveCount(0);
});

test("inspector shows payload, validator result, and a control event", async ({ page }) => {
  await page.goto("/#/sales");
  await expect(page.locator("#inspector-json")).toContainText("ForecastChart");
  await expect(page.locator("#inspector-model")).toContainText("emea");
  await expect(page.locator("#inspector-validator")).toHaveText("valid");
  await page.locator("chikmik-select select").selectOption("amer");
  await expect(page.locator("#inspector-events")).toContainText("change");
});
