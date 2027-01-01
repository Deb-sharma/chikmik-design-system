/* Generated from the DataTable contract. Do not edit by hand. */
export const dataTableDocs = {
  "name": "DataTable",
  "tag": "chikmik-data-table",
  "description": {
    "use": "Use DataTable to show rows of host-provided text, with sorting and paging, such as monthly sales.",
    "avoid": "Do not use DataTable to fetch data or to draw a forecast. Pass columns and rows as properties."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Accessible name for the table.",
      "bindable": true
    },
    {
      "name": "columns",
      "type": "array",
      "required": true,
      "description": "Columns as { key, label }.",
      "bindable": true,
      "fields": [
        {
          "name": "key",
          "type": "string",
          "required": true
        },
        {
          "name": "label",
          "type": "string",
          "required": true
        }
      ]
    },
    {
      "name": "rows",
      "type": "array",
      "required": false,
      "description": "Rows as objects keyed by column key.",
      "bindable": true,
      "item": "record"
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
      "name": "pageSize",
      "type": "number",
      "required": false,
      "description": "Rows shown on one page.",
      "bindable": true
    }
  ],
  "events": [
    {
      "name": "sort-change",
      "description": "Fires when a column sort changes.",
      "detail": "{ key: string, direction: string }"
    },
    {
      "name": "page-change",
      "description": "Fires when the visible page changes.",
      "detail": "{ page: number }"
    }
  ],
  "tokens": [
    "--chikmik-color-text-primary",
    "--chikmik-color-border-default",
    "--chikmik-button-bg",
    "--chikmik-button-fg",
    "--chikmik-button-border",
    "--chikmik-space-xs",
    "--chikmik-space-sm",
    "--chikmik-font-family-body"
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
        "label": "Monthly sales",
        "columns": [
          {
            "key": "month",
            "label": "Month"
          },
          {
            "key": "sales",
            "label": "Sales"
          }
        ],
        "rows": [
          {
            "month": "Jan",
            "sales": "10"
          },
          {
            "month": "Feb",
            "sales": "12"
          }
        ],
        "state": "ready",
        "pageSize": 5
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab reaches sort buttons and paging buttons. Enter or Space activates them.",
  "accessibility": "The table has a label. Cell values are text. Sort state is exposed on column headers.",
  "a2uiExample": {
    "id": "dataTable",
    "component": "DataTable",
    "label": "Monthly sales",
    "columns": [
      {
        "key": "month",
        "label": "Month"
      },
      {
        "key": "sales",
        "label": "Sales"
      }
    ],
    "rows": [
      {
        "month": "Jan",
        "sales": "10"
      },
      {
        "month": "Feb",
        "sales": "12"
      }
    ],
    "state": "ready",
    "pageSize": 5
  }
} as const;
