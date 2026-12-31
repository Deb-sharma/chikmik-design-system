/* Generated from the KpiTile contract. Do not edit by hand. */
export const kpiTileDocs = {
  "name": "KpiTile",
  "tag": "chikmik-kpi-tile",
  "description": {
    "use": "Use KpiTile to show one labelled metric, such as monthly sales or open tickets.",
    "avoid": "Do not use KpiTile for a chart, a table, or a status message. Use ForecastChart, DataTable, or Alert for those."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Metric name.",
      "bindable": true
    },
    {
      "name": "value",
      "type": "string",
      "required": false,
      "description": "Metric value as text.",
      "bindable": true
    },
    {
      "name": "state",
      "type": "string",
      "required": false,
      "description": "ready, loading, empty, or error.",
      "bindable": true
    },
    {
      "name": "errorMessage",
      "type": "string",
      "required": false,
      "description": "Error text when state is error.",
      "bindable": true
    }
  ],
  "events": [],
  "tokens": [
    "--chikmik-card-bg",
    "--chikmik-card-border",
    "--chikmik-card-radius",
    "--chikmik-color-text-primary",
    "--chikmik-color-text-secondary",
    "--chikmik-font-family-body",
    "--chikmik-font-size-title",
    "--chikmik-space-md"
  ],
  "states": [
    "ready",
    "loading",
    "empty",
    "error"
  ],
  "examples": [
    {
      "title": "Monthly sales",
      "props": {
        "label": "Sales",
        "value": "128",
        "state": "ready"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "KpiTile is not interactive.",
  "accessibility": "The metric label and value are text. Loading, empty, and error states are text.",
  "a2uiExample": {
    "id": "kpiTile",
    "component": "KpiTile",
    "label": "Sales",
    "value": "128",
    "state": "ready"
  }
} as const;
