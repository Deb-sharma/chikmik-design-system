import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadPrompts } from "./load-prompts.js";
import { createOpenAiCompatibleProvider } from "./provider.js";
import { buildReport, formatReport } from "./report.js";
import { scoreResponse } from "./score.js";
import { buildSystemPrompt, buildUserPrompt } from "./system-prompt.js";
import type { EvalReport, ModelProvider } from "./types.js";

export const SKIP_MESSAGE = "Skipping evals: CHIKMIK_EVAL_API_KEY is not set.";

export function defaultPromptsDir(): string {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../prompts");
}

export async function runEvals(options: {
  apiKey?: string;
  provider?: ModelProvider;
  promptsDir?: string;
  log?: (message: string) => void;
}): Promise<{ exitCode: number; skipped: boolean; report?: EvalReport }> {
  const log = options.log ?? console.log;
  const apiKey = options.apiKey ?? process.env.CHIKMIK_EVAL_API_KEY;
  const prompts = loadPrompts(options.promptsDir ?? defaultPromptsDir());

  if (!apiKey) {
    log(SKIP_MESSAGE);
    return { exitCode: 0, skipped: true };
  }

  const provider = options.provider ?? createOpenAiCompatibleProvider({ apiKey });
  const system = buildSystemPrompt();
  const results = [];
  for (const prompt of prompts) {
    const response = await provider.complete({
      system,
      user: buildUserPrompt(prompt.prompt, prompt.dataModel),
    });
    results.push(scoreResponse(prompt, response));
  }
  const report = buildReport(results);
  log(formatReport(report, apiKey));
  return { exitCode: 0, skipped: false, report };
}
