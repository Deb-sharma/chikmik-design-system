import type { EvalReport, PromptScore } from "./types.js";

export function buildReport(results: PromptScore[]): EvalReport {
  const promptCount = results.length;
  const validCount = results.filter((result) => result.valid).length;
  const passCount = results.filter((result) => result.passed).length;
  return {
    promptCount,
    validCount,
    passCount,
    firstTryValidity: promptCount === 0 ? 0 : validCount / promptCount,
    passRate: promptCount === 0 ? 0 : passCount / promptCount,
    results,
  };
}

export function redactSecrets(text: string, secrets: Array<string | undefined>): string {
  let output = text;
  for (const secret of secrets) {
    if (secret) output = output.split(secret).join("[redacted]");
  }
  return output;
}

export function formatReport(report: EvalReport, apiKey?: string): string {
  return redactSecrets(JSON.stringify(report, null, 2), [apiKey]);
}
