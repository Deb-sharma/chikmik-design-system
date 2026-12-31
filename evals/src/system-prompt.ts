import { CATALOG_ID } from "@chikmik/catalog/catalog-id";
import { contracts } from "@chikmik/contracts";

export function buildSystemPrompt(): string {
  const descriptions = contracts
    .map((contract) => `${contract.name}: ${contract.description.use} ${contract.description.avoid}`)
    .join("\n");
  return [
    `Compose an A2UI 1.0 payload for catalog ${CATALOG_ID}.`,
    "Return JSON only. Use core catalog component names. Component ids must not contain hyphens.",
    "Do not invent components. Bind host data with { \"@path\": \"/path\" } when a data model is provided.",
    "Component guidance:",
    descriptions,
  ].join("\n");
}

export function buildUserPrompt(prompt: string, dataModel?: Record<string, unknown>): string {
  if (!dataModel) return prompt;
  return `${prompt}\n\nData model:\n${JSON.stringify(dataModel)}`;
}
