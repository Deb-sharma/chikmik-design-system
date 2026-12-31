import { describe, expect, it } from "vitest";
import { createFakeProvider } from "../src/provider.js";
import { buildReport, formatReport } from "../src/report.js";
import { runEvals, SKIP_MESSAGE } from "../src/run.js";
import { scoreResponse } from "../src/score.js";
import type { GoldenPrompt } from "../src/types.js";

const prompt: GoldenPrompt = {
  id: "sales-filters",
  prompt: "Show a region filter",
  must_include: ["Select"],
  must_bind: ["/filters/region"],
  must_not_include: ["Modal"],
};

const validPayload = {
  components: [
    {
      id: "region",
      component: "Select",
      label: "Region",
      value: { "@path": "/filters/region" },
      options: { "@path": "/filters/regionOptions" },
    },
  ],
  dataModel: {
    filters: {
      region: "emea",
      regionOptions: [{ value: "emea", label: "EMEA" }],
    },
  },
};

describe("scoring", () => {
  it("scores a fake provider response", async () => {
    const provider = createFakeProvider(() => JSON.stringify(validPayload));
    const response = await provider.complete({ system: "sys", user: "user" });
    const score = scoreResponse(prompt, response);
    expect(score.valid).toBe(true);
    expect(score.passed).toBe(true);
  });

  it("marks invalid JSON as not valid on the first try", () => {
    const score = scoreResponse(prompt, "not json");
    expect(score.valid).toBe(false);
    expect(score.passed).toBe(false);
  });

  it("fails when a required component is missing", () => {
    const score = scoreResponse(prompt, JSON.stringify({
      components: [{ id: "title", component: "Text", text: "Sales" }],
      dataModel: {},
    }));
    expect(score.valid).toBe(true);
    expect(score.passed).toBe(false);
    expect(score.failures.join(" ")).toMatch(/Select/);
  });

  it("fails when a required binding is missing", () => {
    const score = scoreResponse(prompt, JSON.stringify({
      components: [
        {
          id: "region",
          component: "Select",
          label: "Region",
          value: "emea",
          options: [{ value: "emea", label: "EMEA" }],
        },
      ],
      dataModel: {},
    }));
    expect(score.valid).toBe(true);
    expect(score.passed).toBe(false);
    expect(score.failures.join(" ")).toMatch(/\/filters\/region/);
  });

  it("fails when a forbidden component is present", () => {
    const score = scoreResponse(prompt, JSON.stringify({
      components: [
        ...validPayload.components,
        {
          id: "confirm",
          component: "Modal",
          title: "Confirm",
          trigger: "open",
          content: "body",
        },
        { id: "open", component: "Button", label: "Open" },
        { id: "body", component: "Text", text: "Dismiss?" },
      ],
      dataModel: validPayload.dataModel,
    }));
    expect(score.passed).toBe(false);
    expect(score.failures.join(" ")).toMatch(/Modal/);
  });
});

describe("report and skip", () => {
  it("includes first-try validity and pass rate and redacts the API key", () => {
    const report = buildReport([
      { id: "a", valid: true, passed: true, failures: [] },
      { id: "b", valid: false, passed: false, failures: ["bad"] },
    ]);
    const text = formatReport(report, "secret-key");
    expect(text).toContain("firstTryValidity");
    expect(text).toContain("passRate");
    expect(text).not.toContain("secret-key");
    expect(formatReport({ ...report, results: [{ id: "secret-key", valid: true, passed: true, failures: [] }] }, "secret-key")).not.toContain(
      "secret-key",
    );
  });

  it("skips the live run when no key is set", async () => {
    const messages: string[] = [];
    let called = false;
    const result = await runEvals({
      apiKey: "",
      provider: createFakeProvider(() => {
        called = true;
        return "{}";
      }),
      log: (message) => messages.push(message),
    });
    expect(result.skipped).toBe(true);
    expect(result.exitCode).toBe(0);
    expect(messages).toContain(SKIP_MESSAGE);
    expect(called).toBe(false);
  });
});
