import catalog from "./generated/core.catalog.json" with { type: "json" };
import { CATALOG_ID } from "./catalog-id.js";

export type ValidationError = {
  path: string;
  message: string;
};

export type ValidationResult =
  | { ok: true }
  | { ok: false; errors: ValidationError[] };

type CatalogComponent = {
  id?: unknown;
  component?: unknown;
  [key: string]: unknown;
};

const ID_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const KNOWN = new Set(Object.keys(catalog.components));

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isBinding(value: unknown): value is { "@path": string } {
  return isRecord(value) && typeof value["@path"] === "string";
}

function readPath(model: unknown, pointer: string): { found: boolean; value: unknown } {
  if (!pointer.startsWith("/")) return { found: false, value: undefined };
  const parts = pointer.split("/").filter(Boolean);
  let current: unknown = model;
  for (const part of parts) {
    if (!isRecord(current) || !(part in current)) return { found: false, value: undefined };
    current = current[part];
  }
  return { found: true, value: current };
}

function collectMessages(payload: unknown): { messages: Record<string, unknown>[]; errors: ValidationError[] } {
  const errors: ValidationError[] = [];
  if (Array.isArray(payload)) {
    const messages = payload.filter(isRecord);
    if (messages.length !== payload.length) {
      errors.push({
        path: "$",
        message: "Each payload item must be an A2UI message object.",
      });
    }
    return { messages, errors };
  }
  if (isRecord(payload) && ("createSurface" in payload || "updateComponents" in payload || "updateDataModel" in payload)) {
    return { messages: [payload], errors };
  }
  if (isRecord(payload) && Array.isArray(payload.components)) {
    return {
      messages: [
        {
          version: "1.0",
          createSurface: {
            surfaceId: "surface",
            catalogId: CATALOG_ID,
            components: payload.components,
            dataModel: isRecord(payload.dataModel) ? payload.dataModel : {},
          },
        },
      ],
      errors,
    };
  }
  errors.push({
    path: "$",
    message: "Payload must be an A2UI message, a list of messages, or { components, dataModel }.",
  });
  return { messages: [], errors };
}

function childIds(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string");
  if (isRecord(value) && typeof value.componentId === "string") return [value.componentId];
  return [];
}

/**
 * Validates an A2UI payload against the Chikmik core catalog and collects readable errors.
 */
export function validatePayload(payload: unknown): ValidationResult {
  const { messages, errors } = collectMessages(payload);
  const components: CatalogComponent[] = [];
  let dataModel: Record<string, unknown> = {};
  let sawSurface = false;

  messages.forEach((message, index) => {
    const path = Array.isArray(payload) ? `$[${index}]` : "$";
    if (message.version !== "1.0") {
      errors.push({
        path: `${path}.version`,
        message: 'Set version to "1.0".',
      });
    }
    if (isRecord(message.createSurface)) {
      sawSurface = true;
      const surface = message.createSurface;
      if (typeof surface.surfaceId !== "string" || surface.surfaceId.length === 0) {
        errors.push({
          path: `${path}.createSurface.surfaceId`,
          message: "Add a surfaceId string.",
        });
      }
      if (surface.catalogId !== undefined && surface.catalogId !== CATALOG_ID) {
        errors.push({
          path: `${path}.createSurface.catalogId`,
          message: `Use catalogId "${CATALOG_ID}".`,
        });
      }
      if (Array.isArray(surface.components)) {
        components.push(...(surface.components.filter(isRecord) as CatalogComponent[]));
      }
      if (isRecord(surface.dataModel)) dataModel = { ...dataModel, ...surface.dataModel };
    }
    if (isRecord(message.updateComponents)) {
      const update = message.updateComponents;
      if (!Array.isArray(update.components)) {
        errors.push({
          path: `${path}.updateComponents.components`,
          message: "Provide a components array.",
        });
      } else {
        components.push(...(update.components.filter(isRecord) as CatalogComponent[]));
      }
    }
    if (isRecord(message.updateDataModel)) {
      const update = message.updateDataModel;
      if (typeof update.path === "string" && update.path !== "/") {
        const parts = update.path.split("/").filter(Boolean);
        let cursor = dataModel;
        for (const part of parts.slice(0, -1)) {
          const next = cursor[part];
          if (!isRecord(next)) cursor[part] = {};
          cursor = cursor[part] as Record<string, unknown>;
        }
        const last = parts.at(-1);
        if (last) cursor[last] = update.value;
      } else if (isRecord(update.value)) {
        dataModel = { ...dataModel, ...update.value };
      }
    }
  });

  if (!sawSurface && components.length === 0) {
    errors.push({
      path: "$",
      message: "Add a createSurface message or a components list.",
    });
  }

  const ids = new Map<string, number>();
  components.forEach((component, index) => {
    const path = `components[${index}]`;
    const id = component.id;
    if (typeof id !== "string" || !ID_PATTERN.test(id) || id.includes("-")) {
      errors.push({
        path: `${path}.id`,
        message: "Use a unique UAX #31 id with letters, numbers, or underscores and no hyphens.",
      });
    } else if (ids.has(id)) {
      errors.push({
        path: `${path}.id`,
        message: `Duplicate id "${id}". Give each component a unique id.`,
      });
    } else {
      ids.set(id, index);
    }

    const name = component.component;
    if (typeof name !== "string" || !KNOWN.has(name)) {
      errors.push({
        path: `${path}.component`,
        message: `Unknown component "${String(name)}". Use a name from the core catalog.`,
      });
      return;
    }

    const definition = catalog.components[name as keyof typeof catalog.components] as {
      required?: string[];
      properties?: Record<string, unknown>;
    };
    for (const required of definition.required ?? []) {
      if (component[required] === undefined) {
        errors.push({
          path: `${path}.${required}`,
          message: `Add required property "${required}" on ${name} "${String(id)}".`,
        });
      }
    }

    for (const [key, value] of Object.entries(component)) {
      if (key === "id" || key === "component") continue;
      if (definition.properties && !(key in definition.properties)) {
        errors.push({
          path: `${path}.${key}`,
          message: `Remove unknown property "${key}" from ${name}.`,
        });
      }
      if (isBinding(value)) {
        const resolved = readPath(dataModel, value["@path"]);
        if (!resolved.found) {
          errors.push({
            path: `${path}.${key}`,
            message: `Binding "${value["@path"]}" cannot be resolved. Add that path to the data model or pass a literal value.`,
          });
        }
      }
    }

    if (name === "Row" || name === "Column") {
      for (const childId of childIds(component.children)) {
        if (!components.some((item) => item.id === childId)) {
          errors.push({
            path: `${path}.children`,
            message: `Child id "${childId}" is missing. Add a component with that id.`,
          });
        }
      }
    }
    if (name === "Card" && typeof component.child === "string") {
      if (!components.some((item) => item.id === component.child)) {
        errors.push({
          path: `${path}.child`,
          message: `Child id "${component.child}" is missing. Add a component with that id.`,
        });
      }
    }
  });

  return errors.length ? { ok: false, errors } : { ok: true };
}
