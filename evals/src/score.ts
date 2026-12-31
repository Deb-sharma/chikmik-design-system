import { validatePayload } from "@chikmik/catalog/validator";
import { collectBindings, collectComponents, parseModelResponse } from "./parse-response.js";
import type { GoldenPrompt, PromptScore } from "./types.js";

export function scoreResponse(prompt: GoldenPrompt, response: string): PromptScore {
  const failures: string[] = [];
  let payload: unknown;
  try {
    payload = parseModelResponse(response);
  } catch {
    return {
      id: prompt.id,
      valid: false,
      passed: false,
      failures: ["First response is not valid JSON."],
    };
  }

  const validation = validatePayload(payload);
  const valid = validation.ok;
  if (!validation.ok) {
    failures.push(...validation.errors.map((error) => `${error.path}: ${error.message}`));
  }

  const types = new Set(
    collectComponents(payload)
      .map((component) => component.component)
      .filter((name): name is string => typeof name === "string"),
  );
  const bindings = collectBindings(payload);

  for (const name of prompt.must_include) {
    if (!types.has(name)) failures.push(`Missing required component ${name}.`);
  }
  for (const path of prompt.must_bind) {
    if (!bindings.has(path)) failures.push(`Missing required binding ${path}.`);
  }
  for (const name of prompt.must_not_include) {
    if (types.has(name)) failures.push(`Includes forbidden component ${name}.`);
  }

  return {
    id: prompt.id,
    valid,
    passed: valid && failures.length === 0,
    failures,
  };
}
