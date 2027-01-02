import { expect, test } from "@playwright/test";

test("security page shows alerts, severity filter, and confirm dialog", async ({ page }) => {
  await page.goto("/#/security");
  await expect(page.getByRole("heading", { name: "Security console" })).toBeVisible();
  await expect(page.locator("chikmik-select")).toBeVisible();
  await expect(page.locator("chikmik-alert")).toContainText("Fictional review needed");
  await page.getByRole("button", { name: "Invalid" }).click();
  await expect(page.locator("#errors")).toContainText("Sparkline");
  await page.getByRole("button", { name: "Default" }).click();
  await page.getByRole("button", { name: "Confirm dismiss" }).click();
  await expect(page.locator("chikmik-modal dialog")).toBeVisible();
});

test("chat page keeps two generated surfaces independent", async ({ page }) => {
  await page.goto("/#/chat");
  await expect(page.getByRole("heading", { name: "Chat" })).toBeVisible();
  const first = page.locator("[data-surface='1'] chikmik-select select");
  const second = page.locator("[data-surface='2'] chikmik-select select");
  await expect(first).toHaveValue("emea");
  await expect(second).toHaveValue("amer");
  await first.selectOption("amer");
  await expect(first).toHaveValue("amer");
  await expect(second).toHaveValue("amer");
  await second.selectOption("emea");
  await expect(second).toHaveValue("emea");
  await expect(first).toHaveValue("amer");
  await page.getByRole("button", { name: "Error" }).click();
  await expect(page.getByText("Chat table unavailable", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Invalid" }).click();
  await expect(page.locator("#errors")).toContainText("Sparkline");
});

test("saved report is read-only and shows catalog version and time", async ({ page }) => {
  await page.goto("/#/report");
  await expect(page.getByRole("heading", { name: "Saved report" })).toBeVisible();
  await expect(page.locator("#report-time")).toHaveText("2026-12-30T12:00:00.000Z");
  await expect(page.locator("#report-catalog")).toContainText("https://chikmik.com/catalogs/core/v1");
  await expect(page.locator("#surface")).toHaveAttribute("aria-readonly", "true");
  await expect(page.locator("chikmik-data-table")).toContainText("Jul");
});

test("gallery theme switch restyles the gallery surface", async ({ page }) => {
  await page.goto("/#/gallery");
  await expect(page.getByRole("heading", { name: "Component gallery" })).toBeVisible();
  await expect(page.locator("chikmik-row chikmik-select")).toBeVisible();
  await expect(page.locator("chikmik-text-field")).toBeVisible();
  await expect(page.locator("chikmik-date-range")).toBeVisible();
  await expect(page.locator("chikmik-forecast-chart")).toBeVisible();
  await expect(page.locator("chikmik-data-table")).toBeVisible();
  await expect(page.locator("chikmik-bar-chart")).toBeVisible();
  await expect(page.locator("chikmik-donut-chart")).toBeVisible();
  await expect(page.locator("chikmik-form")).toBeVisible();
  await expect(page.locator("chikmik-modal")).toBeVisible();
  await expect(page.locator("#gallery")).toHaveAttribute("data-theme", "light");
  await page.locator("#gallery-theme").click();
  await expect(page.locator("#gallery")).toHaveAttribute("data-theme", "dark");
});

test("each demo route is reachable from the shell", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Security" }).click();
  await expect(page.getByRole("heading", { name: "Security console" })).toBeVisible();
  await page.getByRole("link", { name: "Chat" }).click();
  await expect(page.getByRole("heading", { name: "Chat" })).toBeVisible();
  await page.getByRole("link", { name: "Report" }).click();
  await expect(page.getByRole("heading", { name: "Saved report" })).toBeVisible();
  await page.getByRole("link", { name: "Gallery" }).click();
  await expect(page.getByRole("heading", { name: "Component gallery" })).toBeVisible();
});
