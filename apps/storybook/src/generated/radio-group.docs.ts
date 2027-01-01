/* Generated from the RadioGroup contract. Do not edit by hand. */
export const radioGroupDocs = {
  "name": "RadioGroup",
  "tag": "chikmik-radio-group",
  "description": {
    "use": "Use RadioGroup when a person must pick one labelled option from a short list.",
    "avoid": "Do not use RadioGroup for many options or for an on or off choice. Use Select or Checkbox for those."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Group label.",
      "bindable": true
    },
    {
      "name": "value",
      "type": "string",
      "required": false,
      "description": "Selected option value.",
      "bindable": true
    },
    {
      "name": "options",
      "type": "array",
      "required": true,
      "description": "Options as { value, label }.",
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
      "name": "disabled",
      "type": "boolean",
      "required": false,
      "description": "Disables the group.",
      "bindable": true
    },
    {
      "name": "required",
      "type": "boolean",
      "required": false,
      "description": "Requires a selected option.",
      "bindable": true
    },
    {
      "name": "name",
      "type": "string",
      "required": false,
      "description": "Form field name.",
      "bindable": false
    }
  ],
  "events": [
    {
      "name": "change",
      "description": "Fires when the selected option changes.",
      "detail": "{ value: string }"
    }
  ],
  "tokens": [
    "--chikmik-input-fg",
    "--chikmik-focus-ring",
    "--chikmik-space-xs",
    "--chikmik-space-sm",
    "--chikmik-font-family-body"
  ],
  "states": [
    "default",
    "disabled"
  ],
  "examples": [
    {
      "title": "Region",
      "props": {
        "label": "Region",
        "value": "emea",
        "name": "region",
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
  "keyboard": "Tab reaches the group. Arrow keys change the selected option.",
  "accessibility": "The group has a label. Each option has a visible label.",
  "a2uiExample": {
    "id": "radioGroup",
    "component": "RadioGroup",
    "label": "Region",
    "value": "emea",
    "name": "region",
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
