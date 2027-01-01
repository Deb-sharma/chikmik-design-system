import catalog from "./generated/core.catalog.json" with { type: "json" };
import { CATALOG_ID } from "./catalog-id.js";

type CatalogDefinition = {
  required?: string[];
  properties?: Record<string, unknown>;
  description?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function fieldList(definition: CatalogDefinition, requiredOnly: boolean): string {
  const names = requiredOnly
    ? (definition.required ?? [])
    : Object.keys(definition.properties ?? {});
  const filtered = names.filter((name) => name !== "id" && name !== "component");
  return filtered.length > 0 ? filtered.join(", ") : "none";
}

function arraySchema(property: unknown): Record<string, unknown> | undefined {
  if (!isRecord(property)) return undefined;
  if (property.type === "array") return property;
  if (!Array.isArray(property.anyOf)) return undefined;
  return property.anyOf.find((entry) => isRecord(entry) && entry.type === "array") as
    | Record<string, unknown>
    | undefined;
}

function schemaTypeText(schema: unknown): string {
  if (!isRecord(schema)) return "unknown";
  if (typeof schema.type === "string") return schema.type;
  if (Array.isArray(schema.type)) {
    return schema.type.filter((entry) => typeof entry === "string").join(", ");
  }
  return "unknown";
}

function itemTypeText(items: unknown): string | undefined {
  if (!isRecord(items) || Object.keys(items).length === 0) return undefined;
  if (isRecord(items.properties)) {
    return Object.entries(items.properties)
      .map(([name, schema]) => `${name} ${schemaTypeText(schema)}`)
      .join(", ");
  }
  if (items.additionalProperties !== undefined) {
    return `record of ${schemaTypeText(items.additionalProperties)}`;
  }
  return undefined;
}

function itemTypeLines(definition: CatalogDefinition): string[] {
  const lines: string[] = [];
  for (const [name, property] of Object.entries(definition.properties ?? {})) {
    if (name === "id" || name === "component") continue;
    const array = arraySchema(property);
    const text = itemTypeText(array?.items);
    if (text) lines.push(`${name} items: ${text}`);
  }
  return lines;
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
        ...itemTypeLines(definition),
        definition.description ?? "",
      ].join("\n"),
    );
  }

  return blocks.join("\n\n");
}
