import { mountSurface } from "@chikmik/catalog";
import { readSurface } from "@chikmik/catalog/host";
import type { ValidationResult } from "@chikmik/catalog/validator";
import type { InspectorHandle } from "./inspector.js";
import type { Recording } from "./payload.js";

const EVENT_NAMES = ["change", "click", "submit"];

export function renderGeneratedSurface(options: {
  host: HTMLElement;
  payload: Recording;
  inspector: InspectorHandle;
  readOnly?: boolean;
}): ValidationResult {
  const { host, payload, inspector, readOnly } = options;
  inspector.clearEvents();
  const surface = readSurface(payload);
  const result = mountSurface(host, payload);
  inspector.setPayload(payload, surface.dataModel, result);
  if (!result.ok) return result;

  const tree = host.firstElementChild;
  if (!(tree instanceof HTMLElement)) return result;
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
  return result;
}
