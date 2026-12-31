import { renderCatalogTree, type CatalogComponent } from "@chikmik/catalog";
import { validatePayload, type ValidationResult } from "@chikmik/catalog/validator";
import type { InspectorHandle } from "./inspector.js";
import { readSurface, type Recording } from "./payload.js";

const EVENT_NAMES = ["change", "click", "submit"];

export function renderGeneratedSurface(options: {
  host: HTMLElement;
  payload: Recording;
  inspector: InspectorHandle;
  readOnly?: boolean;
}): ValidationResult {
  const { host, payload, inspector, readOnly } = options;
  host.replaceChildren();
  inspector.clearEvents();
  const result = validatePayload(payload);
  const surface = readSurface(payload);
  inspector.setPayload(payload, surface.dataModel, result);
  if (!result.ok) return result;

  const tree = renderCatalogTree(surface.components as CatalogComponent[], surface.dataModel, "root");
  if (readOnly) {
    tree.setAttribute("inert", "");
    host.setAttribute("aria-readonly", "true");
  } else {
    host.removeAttribute("aria-readonly");
  }
  for (const name of EVENT_NAMES) {
    tree.addEventListener(name, (event) => {
      inspector.recordEvent(name, (event as CustomEvent).detail ?? {});
    });
  }
  host.append(tree);
  return result;
}
