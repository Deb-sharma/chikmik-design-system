/* Generated from the ForecastChart contract. Do not edit by hand. */
export const forecastChartDocs = {
  "name": "ForecastChart",
  "tag": "chikmik-forecast-chart",
  "description": {
    "use": "Use ForecastChart to show actual values, a prediction, and lower and upper bands over time.",
    "avoid": "Do not use ForecastChart to compute a forecast. Pass mock or host-provided series. Do not use it for a single KPI."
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
      "name": "state",
      "type": "string",
      "required": false,
      "description": "ready, loading, empty, error, or insufficient-history.",
      "bindable": true
    },
    {
      "name": "actuals",
      "type": "array",
      "required": false,
      "description": "Actual points as { x, y }.",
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
      "name": "prediction",
      "type": "array",
      "required": false,
      "description": "Prediction points as { x, y }.",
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
      "name": "lower",
      "type": "array",
      "required": false,
      "description": "Lower band points as { x, y }.",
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
      "name": "upper",
      "type": "array",
      "required": false,
      "description": "Upper band points as { x, y }.",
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
      "description": "Shows the series as a text table.",
      "bindable": true
    }
  ],
  "events": [
    {
      "name": "view-change",
      "description": "Fires when the user switches chart or table view.",
      "detail": "{ tableView: boolean }"
    }
  ],
  "tokens": [
    "--chikmik-color-series-1",
    "--chikmik-color-series-2",
    "--chikmik-color-series-3",
    "--chikmik-color-text-primary",
    "--chikmik-color-bg-surface",
    "--chikmik-color-border-default",
    "--chikmik-card-radius",
    "--chikmik-button-bg",
    "--chikmik-button-fg",
    "--chikmik-button-border",
    "--chikmik-button-radius",
    "--chikmik-space-xs",
    "--chikmik-space-sm",
    "--chikmik-space-md",
    "--chikmik-font-family-body"
  ],
  "states": [
    "ready",
    "loading",
    "empty",
    "error",
    "insufficient-history",
    "table"
  ],
  "examples": [
    {
      "title": "Sales forecast",
      "props": {
        "title": "Sales",
        "state": "ready",
        "actuals": [
          {
            "x": "Jan",
            "y": 12
          }
        ],
        "prediction": [
          {
            "x": "Feb",
            "y": 14
          }
        ],
        "lower": [
          {
            "x": "Feb",
            "y": 11
          }
        ],
        "upper": [
          {
            "x": "Feb",
            "y": 17
          }
        ]
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab reaches the chart or table toggle. The table view exposes the same series as text.",
  "accessibility": "Chart colours come from tokens. Tooltips are plain text. A table view is available for the same data.",
  "a2uiExample": {
    "id": "forecastChart",
    "component": "ForecastChart",
    "title": "Sales",
    "state": "ready",
    "actuals": [
      {
        "x": "Jan",
        "y": 12
      }
    ],
    "prediction": [
      {
        "x": "Feb",
        "y": 14
      }
    ],
    "lower": [
      {
        "x": "Feb",
        "y": 11
      }
    ],
    "upper": [
      {
        "x": "Feb",
        "y": 17
      }
    ]
  }
} as const;
