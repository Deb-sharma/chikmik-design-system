export function extractJsonText(response: string): string {
  const trimmed = response.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced?.[1]?.trim() ?? trimmed;
}

export function parseModelResponse(response: string): unknown {
  return JSON.parse(extractJsonText(response)) as unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function collectComponents(payload: unknown): Array<Record<string, unknown>> {
  const components: Array<Record<string, unknown>> = [];
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    if (!isRecord(value)) return;
    if (typeof value.component === "string" && typeof value.id === "string") {
      components.push(value);
    }
    if (isRecord(value.createSurface) && Array.isArray(value.createSurface.components)) {
      visit(value.createSurface.components);
    }
    if (isRecord(value.updateComponents) && Array.isArray(value.updateComponents.components)) {
      visit(value.updateComponents.components);
    }
    if (Array.isArray(value.components)) visit(value.components);
  };
  visit(payload);
  return components;
}

export function collectBindings(payload: unknown): Set<string> {
  const paths = new Set<string>();
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    if (!isRecord(value)) return;
    if (typeof value["@path"] === "string") paths.add(value["@path"]);
    for (const nested of Object.values(value)) visit(nested);
  };
  visit(payload);
  return paths;
}
