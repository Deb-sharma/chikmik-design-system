import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  barChartContract,
  componentContractSchema,
  contracts,
  dataTableContract,
  selectContract,
} from "../src/index.js";
import { selectProps } from "../src/generated/types.js";

describe("contracts", () => {
  it("validates the Select contract", () => {
    expect(componentContractSchema.parse(selectContract).name).toBe("Select");
    expect(selectContract.description.use.length).toBeGreaterThan(0);
    expect(selectContract.description.avoid.length).toBeGreaterThan(0);
  });

  it("generates Select prop names that match the contract", () => {
    expect([...selectProps]).toEqual(selectContract.props.map((prop) => prop.name));
  });

  it("includes use and avoid guidance on every published contract", () => {
    for (const contract of contracts) {
      expect(contract.description.use).toBeTruthy();
      expect(contract.description.avoid).toBeTruthy();
    }
  });

  it("validates the DataTable contract", () => {
    expect(componentContractSchema.parse(dataTableContract).name).toBe("DataTable");
  });

  it("accepts BarChart values fields", () => {
    const parsed = componentContractSchema.parse({
      ...barChartContract,
      props: barChartContract.props.map((prop) =>
        prop.name === "values"
          ? {
              ...prop,
              fields: [
                { name: "x", type: "string", required: true },
                { name: "y", type: "number", required: true },
              ],
            }
          : prop,
      ),
    });
    const values = parsed.props.find((prop) => prop.name === "values");
    expect(values?.fields).toEqual([
      { name: "x", type: "string", required: true },
      { name: "y", type: "number", required: true },
    ]);
  });

  it("declares BarChart values and DataTable row item types", () => {
    const values = barChartContract.props.find((prop) => prop.name === "values");
    expect(values?.fields).toEqual([
      { name: "x", type: "string", required: true },
      { name: "y", type: "number", required: true },
    ]);
    const rows = dataTableContract.props.find((prop) => prop.name === "rows");
    expect(rows?.item).toBe("record");
    for (const contract of contracts) {
      expect(componentContractSchema.parse(contract).name).toBe(contract.name);
    }
  });

  it("generates typed BarChart values and DataTable rows", () => {
    const types = readFileSync(path.resolve("src/generated/types.ts"), "utf8");
    expect(types).toContain("values?: Array<{ x: string; y: number }>;");
    expect(types).toContain("rows?: Array<Record<string, string | number | boolean>>;");

    const catalog = JSON.parse(
      readFileSync(path.resolve("../catalog/src/generated/core.catalog.json"), "utf8"),
    ) as {
      components: {
        BarChart: { properties: { values: { anyOf: Array<{ items?: { required?: string[]; properties?: Record<string, { type?: string }> } }> } } };
        DataTable: { properties: { rows: { anyOf: Array<{ items?: { additionalProperties?: { type?: string[] } } }> } } };
      };
    };
    const barItems = catalog.components.BarChart.properties.values.anyOf[0]?.items;
    expect(barItems?.required).toEqual(["x", "y"]);
    expect(barItems?.properties?.x?.type).toBe("string");
    expect(barItems?.properties?.y?.type).toBe("number");
    expect(catalog.components.DataTable.properties.rows.anyOf[0]?.items?.additionalProperties?.type).toEqual([
      "string",
      "number",
      "boolean",
    ]);
  });

  it("rejects fields on a string prop", () => {
    const result = componentContractSchema.safeParse({
      ...barChartContract,
      props: barChartContract.props.map((prop) =>
        prop.name === "title"
          ? {
              ...prop,
              fields: [{ name: "x", type: "string", required: true }],
            }
          : prop,
      ),
    });
    expect(result.success).toBe(false);
  });
});
