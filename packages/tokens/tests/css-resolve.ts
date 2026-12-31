import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const cssPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist/css/tokens.css");

type Theme = "light" | "dark";

function parseBlocks(css: string): Record<string, Record<string, string>> {
  const blocks: Record<string, Record<string, string>> = {};
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const regex = /([^{}]+)\{([^}]+)\}/g;
  css = stripped;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(css))) {
    const selectorText = match[1];
    const body = match[2];
    if (!selectorText || !body) continue;
    const selectors = selectorText
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const decls: Record<string, string> = {};
    for (const line of body.split(";")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("/*")) continue;
      const idx = trimmed.indexOf(":");
      if (idx === -1) continue;
      const name = trimmed.slice(0, idx).trim();
      const value = trimmed.slice(idx + 1).trim();
      decls[name] = value;
    }
    for (const selector of selectors) {
      blocks[selector] = { ...(blocks[selector] ?? {}), ...decls };
    }
  }
  return blocks;
}

function resolveValue(value: string, vars: Record<string, string>, seen = new Set<string>()): string {
  return value.replace(/var\((--[a-z0-9-]+)\)/gi, (_, name: string) => {
    if (seen.has(name)) {
      throw new Error(`Circular token reference: ${name}`);
    }
    const next = vars[name];
    if (!next) {
      throw new Error(`Missing token ${name}`);
    }
    const nested = new Set(seen);
    nested.add(name);
    return resolveValue(next, vars, nested);
  });
}

export function loadTokenCss(): string {
  return readFileSync(cssPath, "utf8");
}

export function resolveTheme(theme: Theme, overrides: Record<string, string> = {}): Record<string, string> {
  const blocks = parseBlocks(loadTokenCss());
  const vars = {
    ...(blocks[":root"] ?? {}),
    ...(theme === "light" ? (blocks['[data-theme="light"]'] ?? {}) : {}),
    ...(theme === "dark" ? (blocks['[data-theme="dark"]'] ?? {}) : {}),
    ...overrides,
  };
  const resolved: Record<string, string> = {};
  for (const [name, value] of Object.entries(vars)) {
    resolved[name] = resolveValue(value, vars);
  }
  return resolved;
}

export function resolveSurface(pageTheme: Theme, surfaceTheme: Theme): Record<string, string> {
  const blocks = parseBlocks(loadTokenCss());
  const vars = {
    ...(blocks[":root"] ?? {}),
    ...(pageTheme === "dark" ? (blocks['[data-theme="dark"]'] ?? {}) : (blocks['[data-theme="light"]'] ?? {})),
    ...(surfaceTheme === "dark" ? (blocks['[data-theme="dark"]'] ?? {}) : (blocks['[data-theme="light"]'] ?? {})),
  };
  const resolved: Record<string, string> = {};
  for (const [name, value] of Object.entries(vars)) {
    resolved[name] = resolveValue(value, vars);
  }
  return resolved;
}

function channel(value: number): number {
  const scaled = value / 255;
  return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
}

export function contrastRatio(foreground: string, background: string): number {
  const parse = (hex: string) => {
    const normalized = hex.replace("#", "");
    return [
      Number.parseInt(normalized.slice(0, 2), 16),
      Number.parseInt(normalized.slice(2, 4), 16),
      Number.parseInt(normalized.slice(4, 6), 16),
    ] as const;
  };
  const [fr, fg, fb] = parse(foreground);
  const [br, bg, bb] = parse(background);
  const l1 = 0.2126 * channel(fr) + 0.7152 * channel(fg) + 0.0722 * channel(fb);
  const l2 = 0.2126 * channel(br) + 0.7152 * channel(bg) + 0.0722 * channel(bb);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
