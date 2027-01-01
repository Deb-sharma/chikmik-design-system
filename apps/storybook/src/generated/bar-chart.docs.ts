/* Generated from the BarChart contract. Do not edit by hand. */
export const barChartDocs = {
  "name": "BarChart",
  "tag": "chikmik-bar-chart",
  "description": {
    "use": "Use BarChart to compare labelled values, such as sales by region.",
    "avoid": "Do not use BarChart for a forecast band or a part-to-whole split. Use ForecastChart or DonutChart for those."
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
      "name": "values",
      "type": "array",
      "required": false,
      "description": "Points as { x, y }.",
      "bindable": true,
      "fields": [
        {
          "name": "x",
          "type": "string",
          "required": true
        },
        {
          "name": "y",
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
    "--chikmik-color-text-primary",
    "--chikmik-color-border-default",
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
      "title": "Sales by region",
      "props": {
        "title": "Sales by region",
        "values": [
          {
            "x": "EMEA",
            "y": 10
          },
          {
            "x": "AMER",
            "y": 14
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
    "id": "barChart",
    "component": "BarChart",
    "title": "Sales by region",
    "values": [
      {
        "x": "EMEA",
        "y": 10
      },
      {
        "x": "AMER",
        "y": 14
      }
    ],
    "state": "ready"
  }
} as const;
