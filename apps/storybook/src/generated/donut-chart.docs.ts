/* Generated from the DonutChart contract. Do not edit by hand. */
export const donutChartDocs = {
  "name": "DonutChart",
  "tag": "chikmik-donut-chart",
  "description": {
    "use": "Use DonutChart to show parts of a whole, such as sales share by region.",
    "avoid": "Do not use DonutChart to compare a trend over time. Use ForecastChart or BarChart for that."
  },
  "props": [
    {
      "name": "title",
      "type": "string",
      "required": true,
      "description": "Chart title.",
      "bindable": true
    },
    {
      "name": "slices",
      "type": "array",
      "required": false,
      "description": "Slices as { label, value }.",
      "bindable": true,
      "fields": [
        {
          "name": "label",
          "type": "string",
          "required": true
        },
        {
          "name": "value",
          "type": "number",
          "required": true
        }
      ]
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
    },
    {
      "name": "tableView",
      "type": "boolean",
      "required": false,
      "description": "Shows the table view.",
      "bindable": true
    }
  ],
  "events": [
    {
      "name": "view-change",
      "description": "Fires when the chart or table view changes.",
      "detail": "{ tableView: boolean }"
    }
  ],
  "tokens": [
    "--chikmik-color-series-1",
    "--chikmik-color-series-2",
    "--chikmik-color-series-3",
    "--chikmik-color-text-primary",
    "--chikmik-space-md",
    "--chikmik-font-family-body"
  ],
  "states": [
    "ready",
    "loading",
    "empty",
    "error",
    "table"
  ],
  "examples": [
    {
      "title": "Sales share",
      "props": {
        "title": "Sales share",
        "slices": [
          {
            "label": "EMEA",
            "value": 10
          },
          {
            "label": "AMER",
            "value": 14
          }
        ],
        "state": "ready"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab reaches the chart or table toggle. The table view exposes the same values as text.",
  "accessibility": "Chart colours come from tokens. Tooltips are plain text. A table view is available for the same data.",
  "a2uiExample": {
    "id": "donutChart",
    "component": "DonutChart",
    "title": "Sales share",
    "slices": [
      {
        "label": "EMEA",
        "value": 10
      },
      {
        "label": "AMER",
        "value": 14
      }
    ],
    "state": "ready"
  }
} as const;
