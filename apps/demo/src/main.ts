import "@chikmik/tokens/css";
import "@chikmik/elements";
import { createInspector } from "./inspector.js";
import { renderGallery } from "./pages/gallery.js";
import { recordings, type RecordingName } from "./recordings.js";
import { chatRecordings, type ChatRecordingName } from "./recordings/chat.js";
import { savedReport } from "./recordings/report.js";
import { securityRecordings, type SecurityRecordingName } from "./recordings/security.js";
import { recording } from "./payload.js";
import { renderGeneratedSurface } from "./surface.js";
import "./styles.css";

const app = document.querySelector("#app")!;
const inspector = createInspector();

type Route = "sales" | "security" | "chat" | "report" | "gallery";

function currentRoute(): Route {
  const hash = location.hash.replace(/^#\/?/, "");
  if (hash === "security" || hash === "chat" || hash === "report" || hash === "gallery") return hash;
  return "sales";
}

function stateButtons<T extends string>(
  names: readonly T[],
  onPick: (name: T) => void,
): HTMLElement {
  const states = document.createElement("div");
  states.className = "states";
  states.setAttribute("role", "group");
  states.setAttribute("aria-label", "Recorded states");
  for (const name of names) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.state = name;
    button.textContent = name[0]!.toUpperCase() + name.slice(1);
    button.addEventListener("click", () => onPick(name));
    states.append(button);
  }
  return states;
}

function pageHeader(title: string, intro: string, extra?: HTMLElement): HTMLElement {
  const header = document.createElement("header");
  const heading = document.createElement("h1");
  heading.textContent = title;
  const copy = document.createElement("p");
  copy.textContent = intro;
  header.append(heading, copy);
  if (extra) header.append(extra);
  return header;
}

function renderSales(main: HTMLElement, errors: HTMLElement): void {
  const surface = document.createElement("div");
  surface.id = "surface";
  const apply = (name: RecordingName): void => {
    errors.replaceChildren();
    const result = renderGeneratedSurface({ host: surface, payload: recordings[name], inspector });
    if (!result.ok) {
      const list = document.createElement("ul");
      for (const error of result.errors) {
        const item = document.createElement("li");
        item.textContent = `${error.path}: ${error.message}`;
        list.append(item);
      }
      errors.append(list);
    }
  };
  main.append(
    pageHeader(
      "Sales console",
      "Recorded A2UI and mock sales data. No key or backend.",
      stateButtons(["default", "loading", "empty", "error", "invalid"] as const, apply),
    ),
    errors,
    surface,
  );
  apply("default");
}

function renderSecurity(main: HTMLElement, errors: HTMLElement): void {
  const surface = document.createElement("div");
  surface.id = "surface";
  const apply = (name: SecurityRecordingName): void => {
    errors.replaceChildren();
    const result = renderGeneratedSurface({ host: surface, payload: securityRecordings[name], inspector });
    if (!result.ok) {
      const list = document.createElement("ul");
      for (const error of result.errors) {
        const item = document.createElement("li");
        item.textContent = `${error.path}: ${error.message}`;
        list.append(item);
      }
      errors.append(list);
    }
  };
  main.append(
    pageHeader(
      "Security console",
      "Fictional alerts, a severity filter, and a confirm dialog.",
      stateButtons(["default", "loading", "empty", "error", "invalid"] as const, apply),
    ),
    errors,
    surface,
  );
  apply("default");
}

function renderChat(main: HTMLElement, errors: HTMLElement): void {
  const thread = document.createElement("div");
  thread.id = "chat-thread";
  thread.className = "chat-thread";
  const apply = (name: ChatRecordingName): void => {
    errors.replaceChildren();
    thread.replaceChildren();
    const pair = chatRecordings[name];
    for (const [index, payload] of [pair.first, pair.second].entries()) {
      const message = document.createElement("article");
      message.className = "chat-message";
      message.dataset.surface = String(index + 1);
      const label = document.createElement("p");
      label.textContent = `Message ${index + 1}`;
      const surface = document.createElement("div");
      surface.className = "chat-surface";
      const localInspector = index === 0 ? inspector : createInspector();
      const result = renderGeneratedSurface({ host: surface, payload, inspector: localInspector });
      if (!result.ok) {
        const list = document.createElement("ul");
        for (const error of result.errors) {
          const item = document.createElement("li");
          item.textContent = `${error.path}: ${error.message}`;
          list.append(item);
        }
        errors.append(list);
      }
      message.append(label, surface);
      thread.append(message);
    }
  };
  main.append(
    pageHeader(
      "Chat",
      "Generated screens sit inside messages as independent surfaces.",
      stateButtons(["default", "error", "invalid"] as const, apply),
    ),
    errors,
    thread,
  );
  apply("default");
}

function renderReport(main: HTMLElement, errors: HTMLElement): void {
  const meta = document.createElement("dl");
  meta.id = "report-meta";
  const timeTerm = document.createElement("dt");
  timeTerm.textContent = "Saved at";
  const timeValue = document.createElement("dd");
  timeValue.id = "report-time";
  timeValue.textContent = savedReport.savedAt;
  const catalogTerm = document.createElement("dt");
  catalogTerm.textContent = "Catalog version";
  const catalogValue = document.createElement("dd");
  catalogValue.id = "report-catalog";
  catalogValue.textContent = savedReport.catalogId;
  meta.append(timeTerm, timeValue, catalogTerm, catalogValue);

  const surface = document.createElement("div");
  surface.id = "surface";
  surface.className = "report-surface";
  const payload = recording("report", savedReport.dataSnapshot, savedReport.layout);
  const result = renderGeneratedSurface({ host: surface, payload, inspector, readOnly: true });
  if (!result.ok) {
    const list = document.createElement("ul");
    for (const error of result.errors) {
      const item = document.createElement("li");
      item.textContent = `${error.path}: ${error.message}`;
      list.append(item);
    }
    errors.append(list);
  }
  main.append(
    pageHeader("Saved report", "Read-only layout and data snapshot. Print hides the inspector."),
    meta,
    errors,
    surface,
  );
}

async function renderLiveControls(header: HTMLElement, main: HTMLElement, errors: HTMLElement): Promise<void> {
  try {
    const response = await fetch("/api/live-status");
    if (!response.ok) return;
    const status = (await response.json()) as { enabled?: boolean };
    if (!status.enabled) return;
  } catch {
    return;
  }

  const form = document.createElement("form");
  form.id = "live-form";
  const label = document.createElement("label");
  label.textContent = "Live prompt";
  const input = document.createElement("input");
  input.name = "prompt";
  input.required = true;
  const submit = document.createElement("button");
  submit.type = "submit";
  submit.textContent = "Generate";
  label.append(input);
  form.append(label, submit);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const prompt = input.value;
    const generated = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const payload = (await generated.json()) as Array<Record<string, unknown>>;
    const surface = main.querySelector("#surface") ?? document.createElement("div");
    surface.id = "surface";
    if (!surface.parentElement) main.append(surface);
    errors.replaceChildren();
    const result = renderGeneratedSurface({
      host: surface as HTMLElement,
      payload,
      inspector,
    });
    if (!result.ok) {
      const item = document.createElement("p");
      item.textContent = "Live output failed validation.";
      errors.append(item);
    }
  });
  header.append(form);
}

function renderShell(): void {
  const route = currentRoute();
  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Demo pages");
  for (const [href, label] of [
    ["#/sales", "Sales"],
    ["#/security", "Security"],
    ["#/chat", "Chat"],
    ["#/report", "Report"],
    ["#/gallery", "Gallery"],
  ] as const) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    nav.append(link);
  }

  const errors = document.createElement("div");
  errors.id = "errors";
  errors.setAttribute("role", "status");
  const main = document.createElement("main");
  const layout = document.createElement("div");
  layout.className = "layout";
  layout.append(main, inspector.root);

  app.replaceChildren(nav, layout);

  if (route === "sales") renderSales(main, errors);
  if (route === "security") renderSecurity(main, errors);
  if (route === "chat") renderChat(main, errors);
  if (route === "report") renderReport(main, errors);
  if (route === "gallery") {
    inspector.setPayload({}, {}, { ok: true });
    renderGallery(main);
  }

  const header = main.querySelector("header");
  if (header) void renderLiveControls(header, main, errors);
}

window.addEventListener("hashchange", renderShell);
renderShell();
