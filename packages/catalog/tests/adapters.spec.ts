import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { CATALOG_ID } from "@chikmik/catalog/catalog-id";

const catalog = JSON.parse(
  readFileSync(path.resolve("generated/core.catalog.json"), "utf8"),
) as {
  protocolVersion: string;
  $id: string;
  components: Record<string, { description: string }>;
};

test("generated catalog is self-contained and includes the sales-page entries", () => {
  expect(catalog.protocolVersion).toBe("1.0");
  expect(catalog.$id).toBe(CATALOG_ID);
  expect(Object.keys(catalog.components)).toEqual([
    "Select",
    "TextField",
    "DateRange",
    "ForecastChart",
    "Row",
    "Column",
    "Card",
    "Text",
    "Button",
    "DataTable",
    "KpiTile",
    "Alert",
    "Checkbox",
    "RadioGroup",
    "Tabs",
    "Modal",
    "Form",
    "Icon",
    "BarChart",
    "DonutChart",
  ]);
  expect(JSON.stringify(catalog)).not.toContain("ChoicePicker");
  expect(JSON.stringify(catalog)).not.toContain("DateTimeInput");
  expect(readFileSync(path.resolve("src/index.ts"), "utf8")).not.toContain("basicCatalog");
});

test("catalog JSON renders Select and a change event reaches the host", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogComponent === "function");
  const value = await page.evaluate(async () => {
    const el = window.renderCatalogComponent({
      id: "region",
      component: "Select",
      label: "Region",
      value: "emea",
      options: [
        { value: "emea", label: "EMEA" },
        { value: "amer", label: "AMER" },
      ],
    });
    document.querySelector("#root")!.append(el);
    await (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
    return new Promise<string>((resolve) => {
      el.addEventListener("change", (event: Event) => {
        resolve((event as CustomEvent<{ value: string }>).detail.value);
      });
      const select = el.shadowRoot!.querySelector("chikmik-select")!.shadowRoot!.querySelector("select")!;
      select.value = "amer";
      select.dispatchEvent(new Event("change"));
    });
  });
  expect(value).toBe("amer");
  await expect(page.locator("chikmik-select")).toBeVisible();
});

test("catalog JSON renders TextField from bound values", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogComponent === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogComponent({
        id: "account",
        component: "TextField",
        label: "Account name",
        value: "Northwind",
      }),
    );
  });
  await expect(page.locator("chikmik-text-field input")).toHaveValue("Northwind");
});

test("catalog JSON renders DateRange with bound values", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogComponent === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogComponent({
        id: "period",
        component: "DateRange",
        label: "Period",
        start: "2026-07-01",
        end: "2026-12-31",
      }),
    );
  });
  await expect(page.locator("chikmik-date-range input").nth(0)).toHaveValue("2026-07-01");
  await expect(page.locator("chikmik-date-range input").nth(1)).toHaveValue("2026-12-31");
});

test("catalog JSON renders ForecastChart from bound mock data", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogComponent === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogComponent({
        id: "sales",
        component: "ForecastChart",
        title: "Sales",
        state: "ready",
        actuals: [{ x: "Jan", y: 10 }],
        prediction: [{ x: "Feb", y: 12 }],
        lower: [{ x: "Feb", y: 9 }],
        upper: [{ x: "Feb", y: 15 }],
      }),
    );
  });
  await expect(page.locator("chikmik-forecast-chart")).toContainText("Sales");
});

test("Column children resolve in order", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogTree === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogTree(
        [
          { id: "root", component: "Column", children: ["title", "note"] },
          { id: "title", component: "Text", text: "Sales" },
          { id: "note", component: "Text", text: "Six months" },
        ],
        {},
        "root",
      ),
    );
  });
  await expect(page.locator("chikmik-text")).toHaveText(["Sales", "Six months"]);
});

test("Modal stays closed until the trigger is used", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogTree === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogTree(
        [
          { id: "root", component: "Modal", title: "Edit note", trigger: "open", content: "body", open: true },
          { id: "open", component: "Button", label: "Open" },
          { id: "body", component: "Text", text: "Note" },
        ],
        {},
        "root",
      ),
    );
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Open" }).click();
  await expect(page.getByRole("dialog", { name: "Edit note" })).toBeVisible();
});

test("Tabs selected panel follows bound data", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogTree === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogTree(
        [
          {
            id: "root",
            component: "Tabs",
            label: "Sales views",
            selected: { "@path": "/selected" },
            tabs: [
              { id: "overview", label: "Overview" },
              { id: "details", label: "Details" },
            ],
            children: ["overview", "details"],
          },
          { id: "overview", component: "Text", text: "Overview panel" },
          { id: "details", component: "Text", text: "Details panel" },
        ],
        { selected: "details" },
        "root",
      ),
    );
  });
  await expect(page.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Details panel")).toBeVisible();
});

test("catalog adapters render the remaining core components", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogComponent === "function");
  await page.evaluate(() => {
    const root = document.querySelector("#root")!;
    root.append(
      window.renderCatalogComponent({ id: "tile", component: "KpiTile", label: "Sales", value: "42" }),
      window.renderCatalogComponent({ id: "alert", component: "Alert", status: "danger", message: "Could not save the report." }),
      window.renderCatalogComponent({ id: "box", component: "Checkbox", label: "Include forecast" }),
      window.renderCatalogComponent({
        id: "radios",
        component: "RadioGroup",
        label: "Region",
        value: "emea",
        options: [{ value: "emea", label: "EMEA" }],
      }),
      window.renderCatalogComponent({ id: "icon", component: "Icon", name: "search", label: "Search" }),
      window.renderCatalogComponent({
        id: "bars",
        component: "BarChart",
        title: "Sales by region",
        values: [{ x: "EMEA", y: 10 }],
      }),
      window.renderCatalogComponent({
        id: "share",
        component: "DonutChart",
        title: "Sales share",
        slices: [{ label: "EMEA", value: 10 }],
      }),
    );
  });
  await expect(page.locator("chikmik-kpi-tile")).toContainText("42");
  await expect(page.locator("chikmik-alert")).toContainText("Could not save the report.");
  await expect(page.getByRole("checkbox", { name: "Include forecast" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "EMEA" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Search" })).toBeVisible();
  await expect(page.locator("chikmik-bar-chart")).toContainText("Sales by region");
  await expect(page.locator("chikmik-donut-chart")).toContainText("Sales share");
});

test("Form adapter submit collects slotted field values", async ({ page }) => {
  await page.goto("/packages/catalog/tests/fixture.html");
  await page.waitForFunction(() => typeof window.renderCatalogTree === "function");
  await page.evaluate(() => {
    document.querySelector("#root")!.append(
      window.renderCatalogTree(
        [
          { id: "root", component: "Form", label: "Filters", children: ["region"] },
          {
            id: "region",
            component: "Select",
            label: "Region",
            value: "emea",
            options: [{ value: "emea", label: "EMEA" }],
          },
        ],
        {},
        "root",
      ),
    );
  });
  const values = page.evaluate(
    () =>
      new Promise<Record<string, string>>((resolve) => {
        document.querySelector("chikmik-a2ui-form")!.addEventListener("submit", (event) => {
          resolve((event as unknown as CustomEvent<{ values: Record<string, string> }>).detail.values);
        });
      }),
  );
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(values).resolves.toMatchObject({ Region: "emea" });
});

test("elements work without the catalog package", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const select = document.createElement("chikmik-select") as HTMLElement & {
      label: string;
      value: string;
      options: Array<{ value: string; label: string }>;
    };
    select.label = "Region";
    select.value = "emea";
    select.options = [{ value: "emea", label: "EMEA" }];
    document.querySelector("#root")!.append(select);
  });
  await expect(page.locator("chikmik-select select")).toHaveValue("emea");
});

declare global {
  interface Window {
    renderCatalogComponent: (component: {
      id: string;
      component: string;
      [key: string]: unknown;
    }) => HTMLElement;
    renderCatalogTree: (
      components: Array<{ id: string; component: string; [key: string]: unknown }>,
      dataModel?: Record<string, unknown>,
      rootId?: string,
    ) => HTMLElement;
  }
}
