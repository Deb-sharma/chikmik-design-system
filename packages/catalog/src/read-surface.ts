import { isRecord, type HostComponent, type HostDataModel, type SurfaceRead } from "./host-types.js";

const EMPTY: SurfaceRead = { components: [], dataModel: {} };

function asComponents(value: unknown): HostComponent[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRecord).map((item) => item as HostComponent);
}

function applyDataModelUpdate(model: HostDataModel, update: Record<string, unknown>): HostDataModel {
  if (typeof update.path === "string" && update.path !== "/") {
    const next = { ...model };
    const parts = update.path.split("/").filter(Boolean);
    let cursor: Record<string, unknown> = next;
    for (const part of parts.slice(0, -1)) {
      const child = cursor[part];
      cursor[part] = isRecord(child) ? { ...child } : {};
      cursor = cursor[part] as Record<string, unknown>;
    }
    const last = parts.at(-1);
    if (last) cursor[last] = update.value;
    return next;
  }
  if (isRecord(update.value)) return { ...model, ...update.value };
  return model;
}

function readMessages(messages: Record<string, unknown>[]): SurfaceRead {
  const components: HostComponent[] = [];
  let dataModel: HostDataModel = {};
  let sawSurface = false;

  for (const message of messages) {
    if (isRecord(message.createSurface)) {
      sawSurface = true;
      const surface = message.createSurface;
      components.push(...asComponents(surface.components));
      if (isRecord(surface.dataModel)) dataModel = { ...dataModel, ...surface.dataModel };
    }
    if (isRecord(message.updateComponents)) {
      components.push(...asComponents(message.updateComponents.components));
    }
    if (isRecord(message.updateDataModel)) {
      dataModel = applyDataModelUpdate(dataModel, message.updateDataModel);
    }
  }

  if (!sawSurface && components.length === 0) return EMPTY;
  return { components, dataModel };
}

/**
 * Reads a flat catalog payload or A2UI 1.0 messages into components and a data model.
 * Unreadable input returns an empty component list and an empty data model.
 */
export function readSurface(payload: unknown): SurfaceRead {
  if (Array.isArray(payload)) {
    const messages = payload.filter(isRecord);
    if (messages.length === 0 || messages.length !== payload.length) return EMPTY;
    return readMessages(messages);
  }

  if (!isRecord(payload)) return EMPTY;

  if ("createSurface" in payload || "updateComponents" in payload || "updateDataModel" in payload) {
    return readMessages([payload]);
  }

  if (Array.isArray(payload.components) || isRecord(payload.components)) {
    return {
      components: Array.isArray(payload.components)
        ? asComponents(payload.components)
        : Object.entries(payload.components).flatMap(([id, value]) => {
            if (!isRecord(value)) return [];
            return [{ ...value, id: typeof value.id === "string" ? value.id : id } as HostComponent];
          }),
      dataModel: isRecord(payload.dataModel) ? payload.dataModel : {},
    };
  }

  return EMPTY;
}
