import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { DataTableRow, DataTableState } from "../src/chikmik-data-table.js";

const columns = [
  { key: "month", label: "Month" },
  { key: "sales", label: "Sales" },
];
const rows = [
  { month: "Mar", sales: "12" },
  { month: "Jan", sales: "10" },
  { month: "Feb", sales: "11" },
];

async function mount(
  page: import("@playwright/test").Page,
  state: DataTableState = "ready",
  tableRows: DataTableRow[] = rows,
) {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(
    ({ columns, tableRows, state }) => {
      const table = document.createElement("chikmik-data-table");
      table.label = "Monthly sales";
      table.columns = columns;
      table.rows = tableRows;
      table.state = state;
      table.pageSize = 2;
      table.errorMessage = "Table unavailable";
      document.querySelector("#root")!.append(table);
    },
    { columns, tableRows, state },
  );
}

test("sorting a column reorders visible rows", async ({ page }) => {
  await mount(page);
  await page.getByRole("button", { name: "Month" }).click();
  await expect(page.locator("tbody tr").nth(0)).toContainText("Feb");
  await expect(page.locator("tbody tr").nth(1)).toContainText("Jan");
});

test("paging shows the next rows", async ({ page }) => {
  await mount(page);
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.locator("tbody")).toContainText("Feb");
  await expect(page.locator("tbody tr")).toHaveCount(1);
});

test("empty rows show the empty state", async ({ page }) => {
  await mount(page, "ready", []);
  await expect(page.getByText("No rows")).toBeVisible();
});

test("boolean cell renders as text", async ({ page }) => {
  await mount(page, "ready", [{ month: "Jan", sales: true }]);
  await expect(page.locator("tbody")).toContainText("true");
});

test("loading and error states are visible", async ({ page }) => {
  await mount(page, "loading");
  await expect(page.getByText("Loading table")).toBeVisible();
  await mount(page, "error");
  await expect(page.getByText("Table unavailable")).toBeVisible();
});

test("axe reports no violations for DataTable", async ({ page }) => {
  await mount(page);
  const results = await new AxeBuilder({ page }).include("chikmik-data-table").analyze();
  expect(results.violations).toEqual([]);
});

test("DataTable visual snapshots in both themes", async ({ page }) => {
  await mount(page);
  await expect(page.locator("chikmik-data-table")).toHaveScreenshot("data-table-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-data-table")).toHaveScreenshot("data-table-dark.png");
});
