import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import StyleDictionary from "style-dictionary";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const PREFIX = "chikmik";

function cssName(tokenPath) {
  return `--${PREFIX}-${tokenPath.join("-")}`;
}

function isPrimitive(token) {
  const file = token.filePath ?? "";
  return file.endsWith("primitive.json");
}

function isComponent(token) {
  const file = token.filePath ?? "";
  return file.endsWith("component.json");
}

function isSemantic(token) {
  const file = token.filePath ?? "";
  return file.includes("semantic.");
}

async function loadDictionary(sources) {
  const sd = new StyleDictionary({
    usesDtcg: true,
    source: sources.map((file) => path.join(root, file)),
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: path.join(dist, "tmp") + path.sep,
        files: [
          {
            destination: "unused.css",
            format: "css/variables",
          },
        ],
      },
    },
  });
  await sd.hasInitialized;
  const platform = await sd.getPlatformTokens("css");
  return platform;
}

function aliasPath(token) {
  const original = token.original?.$value;
  if (typeof original === "string" && original.startsWith("{") && original.endsWith("}")) {
    return original.slice(1, -1).split(".");
  }
  return null;
}

function formatValue(token, useReferences) {
  const alias = aliasPath(token);
  if (useReferences && alias) {
    return `var(${cssName(alias)})`;
  }
  const value = token.$value ?? token.value;
  if (Array.isArray(value)) {
    return value.map((part) => (String(part).includes(" ") ? `"${part}"` : part)).join(", ");
  }
  if (value && typeof value === "object" && "value" in value && "unit" in value) {
    return `${value.value}${value.unit}`;
  }
  return String(value);
}

function declarations(tokens, { useReferences }) {
  return tokens
    .map((token) => `  ${cssName(token.path)}: ${formatValue(token, useReferences)};`)
    .join("\n");
}

function block(selector, body) {
  return `${selector} {\n${body}\n}\n`;
}

function resolvedMap(tokens) {
  const out = {};
  for (const token of tokens) {
    out[token.path.join(".")] = {
      name: cssName(token.path),
      value: formatValue(token, false),
      tier: isPrimitive(token) ? "primitive" : isComponent(token) ? "component" : "semantic",
    };
  }
  return out;
}

async function main() {
  await mkdir(path.join(dist, "css"), { recursive: true });
  await mkdir(path.join(root, "src", "generated"), { recursive: true });

  const lightPlatform = await loadDictionary([
    "tokens/primitive.json",
    "tokens/semantic.light.json",
    "tokens/component.json",
  ]);
  const darkPlatform = await loadDictionary([
    "tokens/primitive.json",
    "tokens/semantic.dark.json",
    "tokens/component.json",
  ]);

  const lightList = lightPlatform.allTokens;
  const darkList = darkPlatform.allTokens;

  const primitives = lightList.filter(isPrimitive);
  const lightSemantic = lightList.filter(isSemantic);
  const darkSemantic = darkList.filter(isSemantic);
  const lightComponent = lightList.filter(isComponent);
  const darkComponent = darkList.filter(isComponent);

  const css = [
    "/* Generated from DTCG tokens. Do not edit by hand. */",
    block(":root", declarations(primitives, { useReferences: false })),
    block(
      ':root,\n[data-theme="light"]',
      [
        declarations(lightSemantic, { useReferences: true }),
        declarations(lightComponent, { useReferences: true }),
      ].join("\n"),
    ),
    block(
      '[data-theme="dark"]',
      [
        declarations(darkSemantic, { useReferences: true }),
        declarations(darkComponent, { useReferences: true }),
      ].join("\n"),
    ),
    "",
  ].join("\n");

  await writeFile(path.join(dist, "css", "tokens.css"), css);

  const lightResolved = resolvedMap(lightList);
  const darkResolved = resolvedMap(darkList);
  const names = Object.keys(lightResolved).sort();

  const ts = `/* Generated from DTCG tokens. Do not edit by hand. */
export const tokenNames = ${JSON.stringify(names, null, 2)} as const;

export type TokenName = (typeof tokenNames)[number];

export const tokenCssVariables = ${JSON.stringify(
    Object.fromEntries(names.map((name) => [name, lightResolved[name].name])),
    null,
    2,
  )} as const;

export const tokenTiers = ${JSON.stringify(
    Object.fromEntries(names.map((name) => [name, lightResolved[name].tier])),
    null,
    2,
  )} as const;

export const lightTokens = ${JSON.stringify(
    Object.fromEntries(names.map((name) => [name, lightResolved[name].value])),
    null,
    2,
  )} as const;

export const darkTokens = ${JSON.stringify(
    Object.fromEntries(names.map((name) => [name, darkResolved[name]?.value ?? lightResolved[name].value])),
    null,
    2,
  )} as const;
`;

  await writeFile(path.join(root, "src", "generated", "tokens.ts"), ts);

  const reference = names.map((name) => ({
    name,
    cssVariable: lightResolved[name].name,
    tier: lightResolved[name].tier,
    light: lightResolved[name].value,
    dark: darkResolved[name]?.value ?? lightResolved[name].value,
  }));
  await writeFile(path.join(dist, "token-reference.json"), JSON.stringify(reference, null, 2));
}

await main();
