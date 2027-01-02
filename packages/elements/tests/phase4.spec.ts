import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("KpiTile loading, empty, and error states", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const tile = document.createElement("chikmik-kpi-tile");
    tile.label = "Sales";
    tile.state = "loading";
    document.querySelector("#root")!.append(tile);
  });
  await expect(page.getByText("Loading metric")).toBeVisible();
  await page.evaluate(() => {
    const tile = document.querySelector("chikmik-kpi-tile")!;
    tile.state = "empty";
    tile.value = "";
  });
  await expect(page.getByText("No metric")).toBeVisible();
  await page.evaluate(() => {
    const tile = document.querySelector("chikmik-kpi-tile")!;
    tile.state = "error";
    tile.errorMessage = "Metric unavailable";
  });
  await expect(page.getByText("Metric unavailable")).toBeVisible();
});

test("Alert shows every status as text", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  for (const status of ["info", "success", "warning", "danger"] as const) {
    await page.evaluate((value) => {
      document.querySelector("#root")!.replaceChildren();
      const alert = document.createElement("chikmik-alert");
      alert.status = value;
      alert.message = "Could not save the report.";
      document.querySelector("#root")!.append(alert);
    }, status);
    await expect(page.getByText(status, { exact: true })).toBeVisible();
    await expect(page.getByText("Could not save the report.")).toBeVisible();
  }
});

test("Checkbox change emits a typed event", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const box = document.createElement("chikmik-checkbox");
    box.label = "Include forecast";
    document.querySelector("#root")!.append(box);
  });
  const checked = page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        document.querySelector("chikmik-checkbox")!.addEventListener("change", (event) => {
          resolve((event as CustomEvent<{ checked: boolean }>).detail.checked);
        });
      }),
  );
  await page.getByRole("checkbox", { name: "Include forecast" }).check();
  await expect(checked).resolves.toBe(true);
});

test("RadioGroup arrow keys change the selection", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const group = document.createElement("chikmik-radio-group");
    group.label = "Region";
    group.value = "emea";
    group.options = [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ];
    document.querySelector("#root")!.append(group);
  });
  await page.getByRole("radio", { name: "EMEA" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "AMER" })).toBeChecked();
});

test("Tabs keyboard selects the next panel", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const tabs = document.createElement("chikmik-tabs");
    tabs.label = "Sales views";
    tabs.selected = "overview";
    tabs.tabs = [
      { id: "overview", label: "Overview" },
      { id: "details", label: "Details" },
    ];
    const overview = document.createElement("chikmik-text");
    overview.text = "Overview panel";
    const details = document.createElement("chikmik-text");
    details.text = "Details panel";
    tabs.append(overview, details);
    document.querySelector("#root")!.append(tabs);
  });
  await page.getByRole("tab", { name: "Overview" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Details panel")).toBeVisible();
  await expect(page.getByText("Overview panel")).toBeHidden();
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
});

test("Modal Escape closes and returns focus", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const modal = document.createElement("chikmik-modal");
    modal.title = "Edit note";
    const trigger = document.createElement("chikmik-button");
    trigger.label = "Open";
    trigger.slot = "trigger";
    modal.append(trigger);
    document.querySelector("#root")!.append(modal);
  });
  await page.getByRole("button", { name: "Open" }).click();
  await expect(page.getByRole("dialog", { name: "Edit note" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("chikmik-button")).toBeFocused();
});

test("Form submit collects every slotted input and reset restores defaults", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const form = document.createElement("chikmik-form");
    form.label = "Filters";
    const account = document.createElement("chikmik-text-field");
    account.label = "Account name";
    account.name = "account";
    account.value = "Northwind";
    account.required = true;
    const select = document.createElement("chikmik-select");
    select.label = "Region";
    select.name = "region";
    select.value = "emea";
    select.options = [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ];
    const range = document.createElement("chikmik-date-range");
    range.label = "Period";
    range.name = "period";
    range.start = "2026-07-01";
    range.end = "2026-12-31";
    const box = document.createElement("chikmik-checkbox");
    box.label = "Include forecast";
    box.name = "forecast";
    box.required = true;
    const radios = document.createElement("chikmik-radio-group");
    radios.label = "Channel";
    radios.name = "channel";
    radios.value = "direct";
    radios.options = [
      { value: "direct", label: "Direct" },
      { value: "partner", label: "Partner" },
    ];
    form.append(account, select, range, box, radios);
    document.querySelector("#root")!.append(form);
  });
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByText("Include forecast is required")).toBeVisible();
  await page.getByRole("checkbox", { name: "Include forecast" }).check();
  await page.locator("chikmik-select select").selectOption("amer");
  const values = page.evaluate(
    () =>
      new Promise<Record<string, string>>((resolve) => {
        document.querySelector("chikmik-form")!.addEventListener("submit", (event) => {
          resolve((event as unknown as CustomEvent<{ values: Record<string, string> }>).detail.values);
        });
      }),
  );
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(values).resolves.toMatchObject({
    account: "Northwind",
    region: "amer",
    period: "2026-07-01/2026-12-31",
    forecast: "on",
    channel: "direct",
  });
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.locator("chikmik-select select")).toHaveValue("emea");
  await expect(page.getByRole("checkbox", { name: "Include forecast" })).not.toBeChecked();
});

test("Form reports an empty required TextField", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const form = document.createElement("chikmik-form");
    form.label = "Account";
    const account = document.createElement("chikmik-text-field");
    account.label = "Account name";
    account.name = "account";
    account.required = true;
    form.append(account);
    document.querySelector("#root")!.append(form);
  });
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByText("Account name is required")).toBeVisible();
});

test("Form inside Modal can submit and the dialog can close", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const modal = document.createElement("chikmik-modal");
    modal.title = "Edit filters";
    const trigger = document.createElement("chikmik-button");
    trigger.label = "Open";
    trigger.slot = "trigger";
    const form = document.createElement("chikmik-form");
    form.label = "Filters";
    const box = document.createElement("chikmik-checkbox");
    box.label = "Include forecast";
    box.name = "forecast";
    box.checked = true;
    form.append(box);
    modal.append(trigger, form);
    document.querySelector("#root")!.append(modal);
  });
  await page.getByRole("button", { name: "Open" }).click();
  await expect(page.getByRole("dialog", { name: "Edit filters" })).toBeVisible();
  const submitted = page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        document.querySelector("chikmik-form")!.addEventListener("submit", () => resolve(true));
      }),
  );
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(submitted).resolves.toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("Icon decorative, labelled, and unknown names", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const decorative = document.createElement("chikmik-icon");
    decorative.name = "search";
    decorative.decorative = true;
    const labelled = document.createElement("chikmik-icon");
    labelled.name = "check";
    labelled.label = "Saved";
    const unknown = document.createElement("chikmik-icon");
    unknown.name = "<svg>";
    document.querySelector("#root")!.append(decorative, labelled, unknown);
  });
  await expect(page.locator("chikmik-icon").nth(0).locator("svg")).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("img", { name: "Saved" })).toBeVisible();
  await expect(page.locator("chikmik-icon").nth(2).locator("svg")).toHaveCount(0);
});

test("BarChart and DonutChart loading, empty, error, and table view", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const bar = document.createElement("chikmik-bar-chart");
    bar.title = "Sales by region";
    bar.state = "loading";
    const donut = document.createElement("chikmik-donut-chart");
    donut.title = "Sales share";
    donut.slices = [
      { label: "EMEA", value: 10 },
      { label: "AMER", value: 14 },
    ];
    document.querySelector("#root")!.append(bar, donut);
  });
  await expect(page.getByText("Loading chart")).toBeVisible();
  await page.evaluate(() => {
    const bar = document.querySelector("chikmik-bar-chart")!;
    bar.state = "empty";
    bar.values = [];
  });
  await expect(page.getByText("No chart data")).toBeVisible();
  await page.evaluate(() => {
    const bar = document.querySelector("chikmik-bar-chart")!;
    bar.state = "error";
    bar.errorMessage = "Chart unavailable";
  });
  await expect(page.getByText("Chart unavailable")).toBeVisible();
  await page.locator("chikmik-donut-chart").getByRole("button", { name: "Show table" }).click();
  await expect(page.locator("chikmik-donut-chart table")).toContainText("EMEA");
  await expect(page.locator("chikmik-donut-chart table")).toContainText("14");
});

test("BarChart redraws after theme change and resize", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const chart = document.createElement("chikmik-bar-chart");
    chart.title = "Sales by region";
    chart.values = [{ x: "EMEA", y: 10 }];
    const donut = document.createElement("chikmik-donut-chart");
    donut.title = "Sales share";
    donut.slices = [{ label: "EMEA", value: 10 }];
    document.querySelector("#root")!.append(chart, donut);
  });
  await expect(page.locator("chikmik-bar-chart canvas")).toBeVisible();
  const before = await page.locator("chikmik-bar-chart canvas").evaluate((canvas: HTMLCanvasElement) => canvas.width);
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-bar-chart canvas")).toBeVisible();
  await expect(page.locator("chikmik-donut-chart canvas")).toBeVisible();
  await page.setViewportSize({ width: 480, height: 640 });
  await expect
    .poll(async () => page.locator("chikmik-bar-chart canvas").evaluate((canvas: HTMLCanvasElement) => canvas.width))
    .not.toBe(before);
  await expect(page.locator("chikmik-donut-chart canvas")).toBeVisible();
});

test("axe reports no violations for labelled phase 4 controls", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const tile = document.createElement("chikmik-kpi-tile");
    tile.label = "Sales";
    tile.value = "42";
    const alert = document.createElement("chikmik-alert");
    alert.status = "info";
    alert.message = "Saved.";
    const box = document.createElement("chikmik-checkbox");
    box.label = "Include EMEA";
    const radios = document.createElement("chikmik-radio-group");
    radios.label = "Region";
    radios.value = "emea";
    radios.options = [{ value: "emea", label: "EMEA" }];
    const icon = document.createElement("chikmik-icon");
    icon.name = "search";
    icon.label = "Search";
    document.querySelector("#root")!.append(tile, alert, box, radios, icon);
  });
  const results = await new AxeBuilder({ page }).include("#root").analyze();
  expect(results.violations).toEqual([]);
});

test("phase 4 visual snapshots in both themes", async ({ page }) => {
  await page.goto("/packages/elements/tests/fixture.html");
  await page.evaluate(() => {
    const root = document.querySelector("#root")!;
    const tile = document.createElement("chikmik-kpi-tile");
    tile.label = "Sales";
    tile.value = "42";
    const alert = document.createElement("chikmik-alert");
    alert.status = "warning";
    alert.message = "Review the forecast.";
    const box = document.createElement("chikmik-checkbox");
    box.label = "Include forecast";
    const radios = document.createElement("chikmik-radio-group");
    radios.label = "Region";
    radios.value = "emea";
    radios.options = [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ];
    const icon = document.createElement("chikmik-icon");
    icon.name = "search";
    icon.label = "Search";
    const tabs = document.createElement("chikmik-tabs");
    tabs.label = "Sales views";
    tabs.selected = "overview";
    tabs.tabs = [
      { id: "overview", label: "Overview" },
      { id: "details", label: "Details" },
    ];
    const overview = document.createElement("chikmik-text");
    overview.text = "Overview panel";
    tabs.append(overview);
    const modal = document.createElement("chikmik-modal");
    modal.title = "Edit note";
    const trigger = document.createElement("chikmik-button");
    trigger.label = "Open";
    trigger.slot = "trigger";
    modal.append(trigger);
    const form = document.createElement("chikmik-form");
    form.label = "Filters";
    const bar = document.createElement("chikmik-bar-chart");
    bar.title = "Sales by region";
    bar.values = [
      { x: "EMEA", y: 10 },
      { x: "AMER", y: 14 },
    ];
    const donut = document.createElement("chikmik-donut-chart");
    donut.title = "Sales share";
    donut.slices = [
      { label: "EMEA", value: 10 },
      { label: "AMER", value: 14 },
    ];
    root.append(tile, alert, box, radios, icon, tabs, modal, form, bar, donut);
  });
  await expect(page.locator("chikmik-kpi-tile")).toHaveScreenshot("kpi-tile-light.png");
  await expect(page.locator("chikmik-alert")).toHaveScreenshot("alert-light.png");
  await expect(page.locator("chikmik-checkbox")).toHaveScreenshot("checkbox-light.png");
  await expect(page.locator("chikmik-radio-group")).toHaveScreenshot("radio-group-light.png");
  await expect(page.locator("chikmik-icon")).toHaveScreenshot("icon-light.png");
  await expect(page.locator("chikmik-tabs")).toHaveScreenshot("tabs-light.png");
  await page.getByRole("button", { name: "Open" }).click();
  await expect(page.getByRole("dialog", { name: "Edit note" })).toHaveScreenshot("modal-light.png");
  await page.keyboard.press("Escape");
  await expect(page.locator("chikmik-form")).toHaveScreenshot("form-light.png");
  await expect(page.locator("chikmik-bar-chart")).toHaveScreenshot("bar-chart-light.png");
  await expect(page.locator("chikmik-donut-chart")).toHaveScreenshot("donut-chart-light.png");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await expect(page.locator("chikmik-kpi-tile")).toHaveScreenshot("kpi-tile-dark.png");
  await expect(page.locator("chikmik-alert")).toHaveScreenshot("alert-dark.png");
  await expect(page.locator("chikmik-checkbox")).toHaveScreenshot("checkbox-dark.png");
  await expect(page.locator("chikmik-radio-group")).toHaveScreenshot("radio-group-dark.png");
  await expect(page.locator("chikmik-icon")).toHaveScreenshot("icon-dark.png");
  await expect(page.locator("chikmik-tabs")).toHaveScreenshot("tabs-dark.png");
  await page.getByRole("button", { name: "Open" }).click();
  await expect(page.getByRole("dialog", { name: "Edit note" })).toHaveScreenshot("modal-dark.png");
  await page.keyboard.press("Escape");
  await expect(page.locator("chikmik-form")).toHaveScreenshot("form-dark.png");
  await expect(page.locator("chikmik-bar-chart")).toHaveScreenshot("bar-chart-dark.png");
  await expect(page.locator("chikmik-donut-chart")).toHaveScreenshot("donut-chart-dark.png");
});
