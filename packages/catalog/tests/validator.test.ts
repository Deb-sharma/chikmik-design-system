import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { validatePayload } from "@chikmik/catalog/validator";

const sales = {
  components: [
    { id: "root", component: "Column", children: ["filters", "chartCard", "tableCard"] },
    { id: "filters", component: "Row", children: ["region", "period"] },
    {
      id: "region",
      component: "Select",
      label: "Region",
      value: { "@path": "/filters/region" },
      options: { "@path": "/filters/regionOptions" },
    },
    {
      id: "period",
      component: "DateRange",
      label: "Period",
      start: { "@path": "/filters/start" },
      end: { "@path": "/filters/end" },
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
      start: "2026-07-01",
      end: "2026-12-31",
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

describe("validator", () => {
  it("accepts a valid sales-page payload", () => {
    expect(validatePayload(sales)).toEqual({ ok: true });
  });

  it("names an unknown component", () => {
    const result = validatePayload({
      components: [{ id: "tile", component: "Sparkline", label: "Sales" }],
      dataModel: {},
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.some((error) => error.message.includes("Sparkline"))).toBe(true);
    expect(result.errors.some((error) => error.path.includes("component"))).toBe(true);
  });

  it("names a duplicate id", () => {
    const result = validatePayload({
      components: [
        { id: "region", component: "Text", text: "One" },
        { id: "region", component: "Text", text: "Two" },
      ],
      dataModel: {},
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.some((error) => error.message.includes("region"))).toBe(true);
  });

  it("rejects BarChart points shaped as label and value", () => {
    const result = validatePayload({
      components: [
        {
          id: "bars",
          component: "BarChart",
          title: "Sales",
          values: { "@path": "/chart/values" },
        },
      ],
      dataModel: {
        chart: { values: [{ label: "EMEA", value: 10 }] },
      },
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.some((error) => error.path.includes("values"))).toBe(true);
    expect(result.errors.some((error) => error.message.includes("x") && error.message.includes("y"))).toBe(true);
  });

  it("rejects literal BarChart points shaped as label and value", () => {
    const result = validatePayload({
      components: [
        {
          id: "bars",
          component: "BarChart",
          title: "Sales",
          values: [{ label: "EMEA", value: 10 }],
        },
      ],
      dataModel: {},
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.some((error) => error.path.includes("values"))).toBe(true);
  });

  it("accepts typed BarChart points", () => {
    expect(
      validatePayload({
        components: [
          {
            id: "bars",
            component: "BarChart",
            title: "Sales",
            values: { "@path": "/chart/values" },
          },
        ],
        dataModel: {
          chart: { values: [{ x: "EMEA", y: 10 }] },
        },
      }),
    ).toEqual({ ok: true });
  });

  it("accepts DataTable rows with string, number, or boolean values", () => {
    expect(
      validatePayload({
        components: [
          {
            id: "table",
            component: "DataTable",
            label: "Flags",
            columns: [{ key: "name", label: "Name" }],
            rows: [{ name: "EMEA", sales: 10, active: true }],
          },
        ],
        dataModel: {},
      }),
    ).toEqual({ ok: true });
  });

  it("names an unresolved binding", () => {
    const result = validatePayload({
      components: [{ id: "title", component: "Text", text: { "@path": "/missing" } }],
      dataModel: {},
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.some((error) => error.message.includes("/missing"))).toBe(true);
    expect(result.errors.some((error) => error.path.includes("text"))).toBe(true);
  });

  it("keeps the validator entry free of browser imports", () => {
    const source = readFileSync(path.resolve("src/validator-entry.ts"), "utf8")
      + readFileSync(path.resolve("src/validator.ts"), "utf8");
    expect(source).not.toMatch(/from ["']lit/);
    expect(source).not.toContain("@a2ui/lit");
    expect(source).not.toContain("@a2ui/web_core");
    expect(source).not.toContain("adapters");
  });
});
