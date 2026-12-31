import type { CatalogComponent } from "@chikmik/catalog";
import { recording, type Recording } from "../payload.js";

const alerts = [
  { id: "a1", severity: "high", message: "Fictional login spike in eu-west" },
  { id: "a2", severity: "low", message: "Fictional certificate renews in 14 days" },
];

export const mockSecurity = {
  filters: {
    severity: "all",
    severityOptions: [
      { value: "all", label: "All" },
      { value: "high", label: "High" },
      { value: "low", label: "Low" },
    ],
  },
  alerts: {
    state: "ready",
    columns: [
      { key: "severity", label: "Severity" },
      { key: "message", label: "Message" },
    ],
    rows: alerts.map((alert) => ({ severity: alert.severity, message: alert.message })),
    errorMessage: "",
  },
  banner: {
    status: "warning",
    message: "Fictional review needed for 1 high alert",
  },
};

const components: CatalogComponent[] = [
  { id: "root", component: "Column", children: ["title", "filter", "banner", "tableCard", "confirm"] },
  { id: "title", component: "Text", text: "Security" },
  {
    id: "filter",
    component: "Select",
    label: "Severity",
    value: { "@path": "/filters/severity" },
    options: { "@path": "/filters/severityOptions" },
  },
  {
    id: "banner",
    component: "Alert",
    status: { "@path": "/banner/status" },
    message: { "@path": "/banner/message" },
  },
  { id: "tableCard", component: "Card", child: "table" },
  {
    id: "table",
    component: "DataTable",
    label: "Alerts",
    columns: { "@path": "/alerts/columns" },
    rows: { "@path": "/alerts/rows" },
    state: { "@path": "/alerts/state" },
    errorMessage: { "@path": "/alerts/errorMessage" },
    pageSize: 5,
  },
  {
    id: "confirm",
    component: "Modal",
    title: "Dismiss alert",
    trigger: "dismiss",
    content: "confirmText",
  },
  { id: "dismiss", component: "Button", label: "Confirm dismiss" },
  { id: "confirmText", component: "Text", text: "Dismiss this fictional alert?" },
];

function withState(state: string, errorMessage = ""): Recording {
  return recording(
    "security",
    {
      ...mockSecurity,
      alerts: { ...mockSecurity.alerts, state, errorMessage, rows: state === "empty" ? [] : mockSecurity.alerts.rows },
    },
    components,
  );
}

export const securityRecordings = {
  default: withState("ready"),
  loading: withState("loading"),
  empty: withState("empty"),
  error: withState("error", "Alerts unavailable"),
  invalid: recording("security", mockSecurity, [{ id: "tile", component: "Sparkline", label: "Alerts" }]),
};

export type SecurityRecordingName = keyof typeof securityRecordings;
