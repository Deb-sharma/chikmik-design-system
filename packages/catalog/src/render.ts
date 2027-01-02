import "./adapters.js";
import "./adapters-phase4.js";
import type {
  ChartPoint,
  DataTableColumn,
  DataTableRow,
  SelectOption,
} from "@chikmik/elements";

export type CatalogComponent = {
  id: string;
  component: string;
  [key: string]: unknown;
};

export type CatalogDataModel = Record<string, unknown>;

function isBinding(value: unknown): value is { "@path": string } {
  return Boolean(value && typeof value === "object" && "@path" in value);
}

function readPath(model: CatalogDataModel, pointer: string): unknown {
  const parts = pointer.split("/").filter(Boolean);
  let current: unknown = model;
  for (const part of parts) {
    if (!current || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

function resolveValue(value: unknown, model: CatalogDataModel): unknown {
  if (isBinding(value)) return readPath(model, value["@path"]);
  return value;
}

function childIds(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  return [];
}

/**
 * Renders one catalog component through its adapter. Does not register the A2UI basic catalog.
 */
export function renderCatalogComponent(
  component: CatalogComponent,
  dataModel: CatalogDataModel = {},
): HTMLElement {
  if (component.id.includes("-")) {
    throw new Error(`Component id "${component.id}" must not contain hyphens`);
  }
  const resolved: CatalogComponent = { ...component };
  for (const [key, value] of Object.entries(component)) {
    resolved[key] = resolveValue(value, dataModel);
  }
  if (resolved.component === "Select") {
    const el = document.createElement("chikmik-a2ui-select") as HTMLElement & {
      label: string;
      value: string;
      options: SelectOption[];
      disabled: boolean;
      name: string;
      required: boolean;
    };
    el.label = String(resolved.label ?? "");
    el.value = String(resolved.value ?? "");
    el.options = (resolved.options as SelectOption[]) ?? [];
    el.disabled = Boolean(resolved.disabled);
    el.name = String(resolved.name ?? "");
    el.required = Boolean(resolved.required);
    return el;
  }
  if (resolved.component === "TextField") {
    const el = document.createElement("chikmik-a2ui-text-field") as HTMLElement & {
      label: string;
      name: string;
      value: string;
      type: string;
      placeholder: string;
      required: boolean;
      disabled: boolean;
    };
    el.label = String(resolved.label ?? "");
    el.name = String(resolved.name ?? "");
    el.value = String(resolved.value ?? "");
    el.type = String(resolved.type ?? "text");
    el.placeholder = String(resolved.placeholder ?? "");
    el.required = Boolean(resolved.required);
    el.disabled = Boolean(resolved.disabled);
    return el;
  }
  if (resolved.component === "DateRange") {
    const el = document.createElement("chikmik-a2ui-date-range") as HTMLElement & {
      label: string;
      start: string;
      end: string;
      disabled: boolean;
    };
    el.label = String(resolved.label ?? "");
    el.start = String(resolved.start ?? "");
    el.end = String(resolved.end ?? "");
    el.disabled = Boolean(resolved.disabled);
    return el;
  }
  if (resolved.component === "ForecastChart") {
    const el = document.createElement("chikmik-a2ui-forecast-chart") as HTMLElement & {
      title: string;
      state: string;
      actuals: ChartPoint[];
      prediction: ChartPoint[];
      lower: ChartPoint[];
      upper: ChartPoint[];
      errorMessage: string;
    };
    el.title = String(resolved.title ?? "");
    el.state = String(resolved.state ?? "ready");
    el.actuals = (resolved.actuals as ChartPoint[]) ?? [];
    el.prediction = (resolved.prediction as ChartPoint[]) ?? [];
    el.lower = (resolved.lower as ChartPoint[]) ?? [];
    el.upper = (resolved.upper as ChartPoint[]) ?? [];
    el.errorMessage = String(resolved.errorMessage ?? "");
    return el;
  }
  if (resolved.component === "Row") return document.createElement("chikmik-a2ui-row");
  if (resolved.component === "Column") return document.createElement("chikmik-a2ui-column");
  if (resolved.component === "Card") return document.createElement("chikmik-a2ui-card");
  if (resolved.component === "Text") {
    const el = document.createElement("chikmik-a2ui-text") as HTMLElement & { text: string };
    el.text = String(resolved.text ?? "");
    return el;
  }
  if (resolved.component === "Button") {
    const el = document.createElement("chikmik-a2ui-button") as HTMLElement & {
      label: string;
      type: string;
      disabled: boolean;
    };
    el.label = String(resolved.label ?? "");
    el.type = String(resolved.type ?? "button");
    el.disabled = Boolean(resolved.disabled);
    return el;
  }
  if (resolved.component === "KpiTile") {
    const el = document.createElement("chikmik-a2ui-kpi-tile") as HTMLElement & { label: string; value: string; state: string };
    el.label = String(resolved.label ?? "");
    el.value = String(resolved.value ?? "");
    el.state = String(resolved.state ?? "ready");
    return el;
  }
  if (resolved.component === "Alert") {
    const el = document.createElement("chikmik-a2ui-alert") as HTMLElement & { status: string; message: string };
    el.status = String(resolved.status ?? "info");
    el.message = String(resolved.message ?? "");
    return el;
  }
  if (resolved.component === "Checkbox") {
    const el = document.createElement("chikmik-a2ui-checkbox") as HTMLElement & { label: string; checked: boolean };
    el.label = String(resolved.label ?? "");
    el.checked = Boolean(resolved.checked);
    return el;
  }
  if (resolved.component === "RadioGroup") {
    const el = document.createElement("chikmik-a2ui-radio-group") as HTMLElement & { label: string; value: string; options: { value: string; label: string }[] };
    el.label = String(resolved.label ?? "");
    el.value = String(resolved.value ?? "");
    el.options = (resolved.options as { value: string; label: string }[]) ?? [];
    return el;
  }
  if (resolved.component === "Tabs") {
    const el = document.createElement("chikmik-a2ui-tabs") as HTMLElement & { label: string; selected: string; tabs: { id: string; label: string }[] };
    el.label = String(resolved.label ?? "");
    el.selected = String(resolved.selected ?? "");
    el.tabs = (resolved.tabs as { id: string; label: string }[]) ?? [];
    return el;
  }
  if (resolved.component === "Modal") {
    const el = document.createElement("chikmik-a2ui-modal") as HTMLElement & { title: string };
    el.title = String(resolved.title ?? "");
    return el;
  }
  if (resolved.component === "Form") {
    const el = document.createElement("chikmik-a2ui-form") as HTMLElement & { label: string };
    el.label = String(resolved.label ?? "");
    return el;
  }
  if (resolved.component === "Icon") {
    const el = document.createElement("chikmik-a2ui-icon") as HTMLElement & { name: string; label: string; decorative: boolean };
    el.name = String(resolved.name ?? "");
    el.label = String(resolved.label ?? "");
    el.decorative = Boolean(resolved.decorative);
    return el;
  }
  if (resolved.component === "BarChart") {
    const el = document.createElement("chikmik-a2ui-bar-chart") as HTMLElement & { title: string; values: { x: string; y: number }[]; state: string };
    el.title = String(resolved.title ?? "");
    el.values = (resolved.values as { x: string; y: number }[]) ?? [];
    el.state = String(resolved.state ?? "ready");
    return el;
  }
  if (resolved.component === "DonutChart") {
    const el = document.createElement("chikmik-a2ui-donut-chart") as HTMLElement & { title: string; slices: { label: string; value: number }[]; state: string };
    el.title = String(resolved.title ?? "");
    el.slices = (resolved.slices as { label: string; value: number }[]) ?? [];
    el.state = String(resolved.state ?? "ready");
    return el;
  }
  if (resolved.component === "DataTable") {
    const el = document.createElement("chikmik-a2ui-data-table") as HTMLElement & {
      label: string;
      columns: DataTableColumn[];
      rows: DataTableRow[];
      state: string;
      errorMessage: string;
      pageSize: number;
    };
    el.label = String(resolved.label ?? "");
    el.columns = (resolved.columns as DataTableColumn[]) ?? [];
    el.rows = (resolved.rows as DataTableRow[]) ?? [];
    el.state = String(resolved.state ?? "ready");
    el.errorMessage = String(resolved.errorMessage ?? "");
    el.pageSize = Number(resolved.pageSize ?? 5);
    return el;
  }
  throw new Error(`Unknown catalog component ${resolved.component}`);
}

/**
 * Renders a catalog tree from a flat component list. Child ids resolve in order.
 */
export function renderCatalogTree(
  components: CatalogComponent[],
  dataModel: CatalogDataModel = {},
  rootId = "root",
): HTMLElement {
  const byId = new Map(components.map((component) => [component.id, component]));
  const renderNode = (id: string): HTMLElement => {
    const component = byId.get(id);
    if (!component) throw new Error(`Missing component id "${id}"`);
    const el = renderCatalogComponent(component, dataModel);
    if (component.component === "Row" || component.component === "Column") {
      for (const childId of childIds(component.children)) {
        el.append(renderNode(childId));
      }
    }
    if (component.component === "Card" && typeof component.child === "string") {
      el.append(renderNode(component.child));
    }
    if (component.component === "Tabs" || component.component === "Form") {
      for (const childId of childIds(component.children)) {
        el.append(renderNode(childId));
      }
    }
    if (component.component === "Modal") {
      if (typeof component.trigger === "string") {
        const trigger = renderNode(component.trigger);
        trigger.slot = "trigger";
        el.append(trigger);
      }
      if (typeof component.content === "string") el.append(renderNode(component.content));
    }
    return el;
  };
  return renderNode(rootId);
}
