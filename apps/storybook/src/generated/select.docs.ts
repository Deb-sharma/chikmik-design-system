/* Generated from the Select contract. Do not edit by hand. */
export const selectDocs = {
  "name": "Select",
  "tag": "chikmik-select",
  "description": {
    "use": "Use Select when a person must choose one value from a short labelled list, such as a region or status filter.",
    "avoid": "Do not use Select for free text, multi-select, or a date range. Use TextField for free text and DateRange for start and end dates."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Visible label for the control.",
      "bindable": true
    },
    {
      "name": "value",
      "type": "string",
      "required": false,
      "description": "Currently selected option value.",
      "bindable": true
    },
    {
      "name": "options",
      "type": "array",
      "required": true,
      "description": "List of { value, label } options.",
      "bindable": true,
      "fields": [
        {
          "name": "value",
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
      "name": "name",
      "type": "string",
      "required": false,
      "description": "Form field name.",
      "bindable": false
    },
    {
      "name": "required",
      "type": "boolean",
      "required": false,
      "description": "Requires a selected value.",
      "bindable": true
    },
    {
      "name": "disabled",
      "type": "boolean",
      "required": false,
      "description": "Disables the control.",
      "bindable": true
    }
  ],
  "events": [
    {
      "name": "change",
      "description": "Fires when the selected value changes.",
      "detail": "{ value: string }"
    }
  ],
  "tokens": [
    "--chikmik-input-bg",
    "--chikmik-input-fg",
    "--chikmik-input-border",
    "--chikmik-input-radius",
    "--chikmik-focus-ring",
    "--chikmik-space-xs",
    "--chikmik-space-sm",
    "--chikmik-font-family-body",
    "--chikmik-font-size-body"
  ],
  "states": [
    "default",
    "disabled",
    "empty"
  ],
  "examples": [
    {
      "title": "Region filter",
      "props": {
        "label": "Region",
        "value": "emea",
        "options": [
          {
            "value": "emea",
            "label": "EMEA"
          },
          {
            "value": "amer",
            "label": "AMER"
          }
        ]
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab focuses the labelled select. Arrow keys, typeahead, and Enter change the value.",
  "accessibility": "The control is form-associated and uses a visible label. Automated axe checks cover the default labelled state.",
  "a2uiExample": {
    "id": "select",
    "component": "Select",
    "label": "Region",
    "value": "emea",
    "options": [
      {
        "value": "emea",
        "label": "EMEA"
      },
      {
        "value": "amer",
        "label": "AMER"
      }
    ]
  }
} as const;
