import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { coreComponentNames } from "./catalog.js";
import type { GoldenPrompt } from "./types.js";

const REQUIRED = ["id", "prompt", "must_include", "must_bind", "must_not_include"] as const;

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function parsePrompt(raw: unknown, source: string): GoldenPrompt {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error(`${source} must be a YAML object.`);
  }
  const record = raw as Record<string, unknown>;
  for (const field of REQUIRED) {
    if (!(field in record)) {
      throw new Error(`${source} is missing ${field}.`);
    }
  }
  if (typeof record.id !== "string" || record.id.length === 0) {
    throw new Error(`${source} needs a non-empty id.`);
  }
  if (typeof record.prompt !== "string" || record.prompt.length === 0) {
    throw new Error(`${source} needs a non-empty prompt.`);
  }
  if (!isStringArray(record.must_include) || !isStringArray(record.must_bind) || !isStringArray(record.must_not_include)) {
    throw new Error(`${source} must_include, must_bind, and must_not_include must be string arrays.`);
  }
  const prompt: GoldenPrompt = {
    id: record.id,
    prompt: record.prompt,
    must_include: record.must_include,
    must_bind: record.must_bind,
    must_not_include: record.must_not_include,
  };
  if (record.dataModel && typeof record.dataModel === "object" && !Array.isArray(record.dataModel)) {
    prompt.dataModel = record.dataModel as Record<string, unknown>;
  }
  return prompt;
}

export function loadPrompts(directory: string): GoldenPrompt[] {
  const files = readdirSync(directory)
    .filter((name) => name.endsWith(".yaml") || name.endsWith(".yml"))
    .sort();
  const known = new Set(coreComponentNames());
  const prompts = files.map((name) => {
    const source = path.join(directory, name);
    return parsePrompt(parse(readFileSync(source, "utf8")), source);
  });
  if (prompts.length < 20) {
    throw new Error(`Need at least 20 golden prompts, found ${prompts.length}.`);
  }
  for (const prompt of prompts) {
    for (const name of prompt.must_include) {
      if (!known.has(name)) {
        throw new Error(`Prompt ${prompt.id} must_include names unknown component "${name}".`);
      }
    }
  }
  return prompts;
}
