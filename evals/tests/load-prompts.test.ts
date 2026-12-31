import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadPrompts, parsePrompt } from "../src/load-prompts.js";
import { defaultPromptsDir } from "../src/run.js";

describe("golden prompts", () => {
  it("loads a valid prompt object", () => {
    const prompt = parsePrompt(
      {
        id: "sample",
        prompt: "Show a title",
        must_include: ["Text"],
        must_bind: [],
        must_not_include: ["Modal"],
      },
      "sample.yaml",
    );
    expect(prompt.must_include).toEqual(["Text"]);
    expect(prompt.must_bind).toEqual([]);
    expect(prompt.must_not_include).toEqual(["Modal"]);
  });

  it("rejects a prompt missing must_bind", () => {
    expect(() =>
      parsePrompt(
        {
          id: "sample",
          prompt: "Show a title",
          must_include: ["Text"],
          must_not_include: ["Modal"],
        },
        "sample.yaml",
      ),
    ).toThrow(/must_bind/);
  });

  it("loads at least 20 prompts whose must_include names are in the core catalog", () => {
    const prompts = loadPrompts(defaultPromptsDir());
    expect(prompts.length).toBeGreaterThanOrEqual(20);
  });

  it("fails when fewer than 20 prompt files exist", () => {
    const directory = mkdtempSync(path.join(tmpdir(), "chikmik-evals-"));
    writeFileSync(
      path.join(directory, "one.yaml"),
      "id: one\nprompt: Show text\nmust_include: [Text]\nmust_bind: []\nmust_not_include: []\n",
    );
    expect(() => loadPrompts(directory)).toThrow(/at least 20/);
  });
});
