import catalog from "./generated/core.catalog.json" with { type: "json" };
import { CATALOG_ID } from "./catalog-id.js";

type CatalogDefinition = {
  required?: string[];
  properties?: Record<string, unknown>;
  description?: string;
};

function fieldList(definition: CatalogDefinition, requiredOnly: boolean): string {
  const names = requiredOnly
    ? (definition.required ?? [])
    : Object.keys(definition.properties ?? {});
  const filtered = names.filter((name) => name !== "id" && name !== "component");
  return filtered.length > 0 ? filtered.join(", ") : "none";
}

/**
 * Builds model prompt text from the generated core catalog.
 */
export function catalogPrompt(): string {
  const blocks = [
    `Catalog id: ${CATALOG_ID}`,
    "Reply with JSON only.",
    "Use a flat component list. Each component id uses letters, numbers, or underscores and must not contain hyphens.",
    'Bind data with { "@path": "/..." } pointers into the data model.',
  ];

  for (const [name, raw] of Object.entries(catalog.components)) {
    const definition = raw as CatalogDefinition;
    blocks.push(
      [
        name,
        `Required: ${fieldList(definition, true)}`,
        `Properties: ${fieldList(definition, false)}`,
        definition.description ?? "",
      ].join("\n"),
    );
  }

  return blocks.join("\n\n");
}
