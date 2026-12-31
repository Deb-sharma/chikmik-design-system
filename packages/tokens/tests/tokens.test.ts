import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { contrastRatio, loadTokenCss, resolveSurface, resolveTheme } from "./css-resolve.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readJson(relativePath: string): unknown {
  return JSON.parse(readFileSync(path.join(root, relativePath), "utf8"));
}

function walkTokens(
  node: unknown,
  visit: (token: { $value: unknown }, pathParts: string[]) => void,
  pathParts: string[] = [],
): void {
  if (!node || typeof node !== "object") return;
  const record = node as Record<string, unknown>;
  if ("$value" in record) {
    visit(record as { $value: unknown }, pathParts);
    return;
  }
  for (const [key, child] of Object.entries(record)) {
    if (key.startsWith("$")) continue;
    walkTokens(child, visit, [...pathParts, key]);
  }
}

describe("token source", () => {
  it("aliases semantic tokens to primitives and component tokens to semantics", () => {
    const primitives = new Set<string>();
    walkTokens(readJson("tokens/primitive.json"), (_token, pathParts) => {
      primitives.add(pathParts.join("."));
    });
    const semantics = new Set<string>();
    for (const file of ["tokens/semantic.light.json", "tokens/semantic.dark.json"]) {
      walkTokens(readJson(file), (token, pathParts) => {
        semantics.add(pathParts.join("."));
        expect(String(token.$value)).toMatch(/^\{.+\}$/);
        expect(primitives.has(String(token.$value).slice(1, -1))).toBe(true);
      });
    }
    walkTokens(readJson("tokens/component.json"), (token, pathParts) => {
      expect(pathParts.length).toBeGreaterThan(0);
      expect(String(token.$value)).toMatch(/^\{.+\}$/);
      expect(semantics.has(String(token.$value).slice(1, -1))).toBe(true);
    });
  });

  it("includes type, spacing, status, severity, and series tokens in both themes", () => {
    for (const file of ["tokens/semantic.light.json", "tokens/semantic.dark.json"]) {
      const names = new Set<string>();
      walkTokens(readJson(file), (_token, pathParts) => names.add(pathParts.join(".")));
      expect(names.has("font.family.body")).toBe(true);
      expect(names.has("space.md")).toBe(true);
      for (const status of ["info", "success", "warning", "danger"]) {
        expect(names.has(`color.status.${status}`)).toBe(true);
      }
      for (const severity of ["low", "medium", "high", "critical"]) {
        expect(names.has(`color.severity.${severity}`)).toBe(true);
      }
      for (const series of ["1", "2", "3", "4", "5", "6"]) {
        expect(names.has(`color.series.${series}`)).toBe(true);
      }
    }
    const spaces: number[] = [];
    walkTokens(readJson("tokens/primitive.json"), (token, pathParts) => {
      if (pathParts[0] === "space") {
        const value = token.$value as { value: number; unit: string };
        spaces.push(value.value);
        expect(value.unit).toBe("px");
      }
    });
    expect(spaces.every((value) => value % 4 === 0)).toBe(true);
  });
});

describe("generated outputs", () => {
  it("marks generated CSS and TypeScript as generated", () => {
    const css = loadTokenCss();
    const ts = readFileSync(path.join(root, "src/generated/tokens.ts"), "utf8");
    expect(css).toContain("Generated from DTCG tokens. Do not edit by hand.");
    expect(ts).toContain("Generated from DTCG tokens. Do not edit by hand.");
    expect(css).toContain("--chikmik-color-bg-canvas");
    expect(ts).toContain("color.bg.canvas");
  });

  it("emits light defaults and dark theme selectors", () => {
    const css = loadTokenCss();
    expect(css).toContain(":root");
    expect(css).toContain('[data-theme="light"]');
    expect(css).toContain('[data-theme="dark"]');
  });
});

describe("themes and overrides", () => {
  it("resolves different semantic colors per theme", () => {
    const light = resolveTheme("light");
    const dark = resolveTheme("dark");
    expect(light["--chikmik-color-bg-canvas"]).not.toBe(dark["--chikmik-color-bg-canvas"]);
    expect(light["--chikmik-color-text-primary"]).not.toBe(dark["--chikmik-color-text-primary"]);
    expect(light["--chikmik-color-status-danger"]).not.toBe(dark["--chikmik-color-status-danger"]);
    expect(light["--chikmik-font-family-body"]).toContain("system-ui");
  });

  it("lets two surfaces keep separate themes", () => {
    const lightSurface = resolveSurface("dark", "light");
    const darkSurface = resolveSurface("light", "dark");
    expect(lightSurface["--chikmik-color-bg-surface"]).toBe(resolveTheme("light")["--chikmik-color-bg-surface"]);
    expect(darkSurface["--chikmik-color-bg-surface"]).toBe(resolveTheme("dark")["--chikmik-color-bg-surface"]);
  });

  it("applies a host semantic override without changing token source", () => {
    const sourceBefore = readFileSync(path.join(root, "tokens/semantic.light.json"), "utf8");
    const overridden = resolveTheme("light", {
      "--chikmik-color-bg-canvas": "#112233",
    });
    expect(overridden["--chikmik-color-bg-canvas"]).toBe("#112233");
    expect(readFileSync(path.join(root, "tokens/semantic.light.json"), "utf8")).toBe(sourceBefore);
  });
});

describe("contrast", () => {
  for (const theme of ["light", "dark"] as const) {
    it(`meets body text contrast in the ${theme} theme`, () => {
      const tokens = resolveTheme(theme);
      const textPrimary = tokens["--chikmik-color-text-primary"];
      const textSecondary = tokens["--chikmik-color-text-secondary"];
      const bgCanvas = tokens["--chikmik-color-bg-canvas"];
      const bgSurface = tokens["--chikmik-color-bg-surface"];
      expect(textPrimary && textSecondary && bgCanvas && bgSurface).toBeTruthy();
      expect(contrastRatio(textPrimary!, bgCanvas!)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(textPrimary!, bgSurface!)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(textSecondary!, bgSurface!)).toBeGreaterThanOrEqual(4.5);
    });

    it(`meets control boundary contrast in the ${theme} theme`, () => {
      const tokens = resolveTheme(theme);
      const border = tokens["--chikmik-color-border-default"];
      const inputBorder = tokens["--chikmik-input-border"];
      const bgSurface = tokens["--chikmik-color-bg-surface"];
      expect(border && inputBorder && bgSurface).toBeTruthy();
      expect(contrastRatio(border!, bgSurface!)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(inputBorder!, bgSurface!)).toBeGreaterThanOrEqual(3);
    });
  }
});
