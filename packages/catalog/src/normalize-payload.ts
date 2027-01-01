import catalog from "./generated/core.catalog.json" with { type: "json" };
import { isRecord, type HostComponent, type HostDataModel, type SurfaceRead } from "./host-types.js";
import { readSurface } from "./read-surface.js";

type CatalogDefinition = {
  required?: string[];
  properties?: Record<string, unknown>;
};

const DISPLAY_FIELDS = ["label", "title", "text", "message"] as const;
const ID_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

function definitionFor(name: unknown): CatalogDefinition | undefined {
  if (typeof name !== "string") return undefined;
  return catalog.components[name as keyof typeof catalog.components] as CatalogDefinition | undefined;
}

function sanitizeId(value: string): string {
  let next = value.replace(/-/g, "_").replace(/[^A-Za-z0-9_]/g, "_");
  if (!ID_PATTERN.test(next)) {
    next = `_${next.replace(/^[^A-Za-z_]+/, "")}`;
  }
  return next.length > 0 ? next : "component";
}

function flattenComponent(
  raw: Record<string, unknown>,
  collected: HostComponent[],
  idMap: Map<string, string>,
): string {
  const originalId = typeof raw.id === "string" && raw.id.length > 0
    ? raw.id
    : String(raw.component ?? "component");
  const id = sanitizeId(originalId);
  idMap.set(originalId, id);

  const component: HostComponent = {
    ...raw,
    id,
    component: typeof raw.component === "string" ? raw.component : "",
  };

  if ("children" in component) {
    component.children = flattenChildValue(component.children, collected, idMap);
  }
  if ("child" in component) {
    component.child = flattenChildValue(component.child, collected, idMap);
  }
  if ("trigger" in component) {
    component.trigger = flattenChildValue(component.trigger, collected, idMap);
  }
  if ("content" in component) {
    component.content = flattenChildValue(component.content, collected, idMap);
  }

  collected.push(component);
  return id;
}

function flattenChildValue(
  value: unknown,
  collected: HostComponent[],
  idMap: Map<string, string>,
): unknown {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value.map((item) => flattenChildValue(item, collected, idMap));
  }
  if (isRecord(value) && typeof value.componentId === "string") {
    return value;
  }
  if (isRecord(value) && typeof value.component === "string") {
    return flattenComponent(value, collected, idMap);
  }
  return value;
}

function sourceComponents(payload: unknown): Record<string, unknown>[] {
  if (isRecord(payload) && isRecord(payload.components)) {
    return Object.entries(payload.components).flatMap(([id, value]) => {
      if (!isRecord(value)) return [];
      return [{ ...value, id: typeof value.id === "string" ? value.id : id }];
    });
  }
  if (isRecord(payload) && Array.isArray(payload.components)) {
    return payload.components.filter(isRecord);
  }
  return readSurface(payload).components;
}

function repairAliases(component: HostComponent): void {
  const name = component.component;
  if (
    (name === "Button" || name === "Form" || name === "Select")
    && component.label === undefined
    && component.text !== undefined
  ) {
    component.label = component.text;
  }
  if (name === "Text" && component.text === undefined && component.label !== undefined) {
    component.text = component.label;
  }
  if (name === "DataTable" && Array.isArray(component.columns)) {
    component.columns = component.columns.map((column) => {
      if (!isRecord(column)) return column;
      if (column.key === undefined && typeof column.id === "string") {
        const next: Record<string, unknown> = { ...column, key: column.id };
        delete next.id;
        return next;
      }
      return column;
    });
  }
}

function dropUnknown(component: HostComponent): HostComponent {
  const definition = definitionFor(component.component);
  if (!definition?.properties) return component;
  const next: HostComponent = { id: component.id, component: component.component };
  for (const [key, value] of Object.entries(component)) {
    if (key === "id" || key === "component") continue;
    if (key in definition.properties) next[key] = value;
  }
  return next;
}

function fillDisplayFields(component: HostComponent): void {
  const definition = definitionFor(component.component);
  const required = new Set(definition?.required ?? []);
  for (const field of DISPLAY_FIELDS) {
    if (required.has(field) && component[field] === undefined) {
      component[field] = component.id;
    }
  }
}

function rewriteChildIds(component: HostComponent, idMap: Map<string, string>): void {
  const rewrite = (value: unknown): unknown => {
    if (typeof value === "string") return idMap.get(value) ?? sanitizeId(value);
    if (Array.isArray(value)) return value.map((item) => rewrite(item));
    if (isRecord(value) && typeof value.componentId === "string") {
      return {
        ...value,
        componentId: idMap.get(value.componentId) ?? sanitizeId(value.componentId),
      };
    }
    return value;
  };
  if ("children" in component) component.children = rewrite(component.children);
  if ("child" in component) component.child = rewrite(component.child);
  if ("trigger" in component) component.trigger = rewrite(component.trigger);
  if ("content" in component) component.content = rewrite(component.content);
}

/**
 * Repairs common model payload mistakes into a catalog-shaped object.
 * Does not validate the result.
 */
export function normalizePayload(payload: unknown): SurfaceRead {
  const dataModel: HostDataModel = isRecord(payload) && isRecord(payload.dataModel)
    ? payload.dataModel
    : readSurface(payload).dataModel;

  const collected: HostComponent[] = [];
  const idMap = new Map<string, string>();
  for (const item of sourceComponents(payload)) {
    flattenComponent(item, collected, idMap);
  }

  const repaired = collected.map((component) => {
    const next = { ...component };
    repairAliases(next);
    fillDisplayFields(next);
    rewriteChildIds(next, idMap);
    return dropUnknown(next);
  });

  return { components: repaired, dataModel };
}
