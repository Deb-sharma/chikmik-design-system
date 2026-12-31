import type { ValidationResult } from "@chikmik/catalog/validator";

export type InspectorHandle = {
  root: HTMLElement;
  setPayload(payload: unknown, dataModel: unknown, result: ValidationResult): void;
  recordEvent(name: string, detail: unknown): void;
  clearEvents(): void;
};

function panel(title: string, id: string): { wrap: HTMLElement; body: HTMLElement } {
  const wrap = document.createElement("section");
  wrap.className = "inspector-panel";
  const heading = document.createElement("h2");
  heading.textContent = title;
  const body = document.createElement("pre");
  body.id = id;
  wrap.append(heading, body);
  return { wrap, body };
}

export function createInspector(): InspectorHandle {
  const root = document.createElement("aside");
  root.id = "inspector";
  root.setAttribute("aria-label", "Inspector");
  const json = panel("A2UI JSON", "inspector-json");
  const model = panel("Data model", "inspector-model");
  const events = panel("Events", "inspector-events");
  const validator = panel("Validator result", "inspector-validator");
  root.append(json.wrap, model.wrap, events.wrap, validator.wrap);

  const eventLines: string[] = [];

  return {
    root,
    setPayload(payload, dataModel, result) {
      json.body.textContent = JSON.stringify(payload, null, 2);
      model.body.textContent = JSON.stringify(dataModel, null, 2);
      validator.body.textContent = result.ok
        ? "valid"
        : result.errors.map((error) => `${error.path}: ${error.message}`).join("\n");
    },
    recordEvent(name, detail) {
      eventLines.push(`${name}: ${JSON.stringify(detail)}`);
      events.body.textContent = eventLines.join("\n");
    },
    clearEvents() {
      eventLines.length = 0;
      events.body.textContent = "";
    },
  };
}
