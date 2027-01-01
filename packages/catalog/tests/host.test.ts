import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { catalogPrompt, normalizePayload, readSurface, validatePayload } from "@chikmik/catalog/host";

const flat = {
  components: [
    { id: "root", component: "Column", children: ["title"] },
    { id: "title", component: "Text", text: "Sales" },
  ],
  dataModel: { title: "Sales" },
};

const messages = [
  {
    version: "1.0",
    createSurface: {
      surfaceId: "sales",
      dataModel: { title: "Sales" },
    },
  },
  {
    version: "1.0",
    updateComponents: {
      surfaceId: "sales",
      components: flat.components,
    },
  },
];

describe("readSurface", () => {
  it("reads a flat payload", () => {
    expect(readSurface(flat)).toEqual({
      components: flat.components,
      dataModel: flat.dataModel,
    });
  });

  it("reads A2UI messages with createSurface and updateComponents", () => {
    expect(readSurface(messages)).toEqual({
      components: flat.components,
      dataModel: flat.dataModel,
    });
  });

  it("returns an empty surface for an unreadable payload", () => {
    expect(readSurface("not a payload")).toEqual({ components: [], dataModel: {} });
    expect(readSurface(null)).toEqual({ components: [], dataModel: {} });
    expect(readSurface({ hello: "world" })).toEqual({ components: [], dataModel: {} });
  });
});

describe("catalogPrompt", () => {
  it("names Button, its required label, and the catalog Button guidance", () => {
    const prompt = catalogPrompt();
    expect(prompt).toContain("https://chikmik.com/catalogs/core/v1");
    expect(prompt).toContain("Button");
    expect(prompt).toContain("label");
    expect(prompt).toContain(
      "Use Button for one labelled action, such as applying filters or moving to the next table page.",
    );
    expect(prompt).toContain("Select");
    expect(prompt).toContain("Text");
  });

  it("includes BarChart values items with x and y", () => {
    const prompt = catalogPrompt();
    expect(prompt).toContain("BarChart");
    expect(prompt).toContain("values items: x string, y number");
  });
});

describe("normalizePayload", () => {
  it("maps Button text onto label and drops text", () => {
    const repaired = normalizePayload({
      components: [{ id: "save", component: "Button", text: "Save" }],
      dataModel: {},
    });
    expect(repaired.components).toEqual([{ id: "save", component: "Button", label: "Save" }]);
  });

  it("flattens a nested component map into a list of id children", () => {
    const repaired = normalizePayload({
      components: {
        root: {
          component: "Column",
          children: [{ id: "title", component: "Text", text: "Sales" }],
        },
      },
      dataModel: {},
    });
    expect(repaired.components).toEqual([
      { id: "title", component: "Text", text: "Sales" },
      { id: "root", component: "Column", children: ["title"] },
    ]);
  });

  it("leaves BarChart label-value points unchanged so validation still fails", () => {
    const repaired = normalizePayload({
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
    expect(repaired.dataModel).toEqual({
      chart: { values: [{ label: "EMEA", value: 10 }] },
    });
    expect(repaired.components[0]?.values).toEqual({ "@path": "/chart/values" });
    const result = validatePayload(repaired);
    expect(result.ok).toBe(false);
  });

  it("replaces hyphenated ids and fills a missing required label from the id", () => {
    const repaired = normalizePayload({
      components: [{ id: "save-button", component: "Button" }],
      dataModel: {},
    });
    expect(repaired.components).toEqual([
      { id: "save_button", component: "Button", label: "save_button" },
    ]);
  });
});

describe("host entry", () => {
  it("imports in Node and builds a catalog prompt", () => {
    const result = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        'import { catalogPrompt } from "@chikmik/catalog/host"; const prompt = catalogPrompt(); if (!prompt.includes("Button")) process.exit(1);',
      ],
      { cwd: path.resolve("."), encoding: "utf8" },
    );
    expect(result.status).toBe(0);
  });

  it("keeps the host entry free of browser imports", () => {
    const source = [
      "src/host-entry.ts",
      "src/read-surface.ts",
      "src/catalog-prompt.ts",
      "src/normalize-payload.ts",
      "src/host-types.ts",
      "src/validator.ts",
      "src/catalog-id.ts",
    ]
      .map((file) => readFileSync(path.resolve(file), "utf8"))
      .join("\n");
    expect(source).not.toMatch(/from ["']lit/);
    expect(source).not.toContain("@a2ui/lit");
    expect(source).not.toContain("@a2ui/web_core");
    expect(source).not.toContain("adapters");
    expect(source).not.toContain("./render");
  });
});



