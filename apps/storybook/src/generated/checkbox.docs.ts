/* Generated from the Checkbox contract. Do not edit by hand. */
export const checkboxDocs = {
  "name": "Checkbox",
  "tag": "chikmik-checkbox",
  "description": {
    "use": "Use Checkbox for one labelled on or off choice, such as including a sales region.",
    "avoid": "Do not use Checkbox to pick one option from a list. Use RadioGroup or Select for that."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Visible label.",
      "bindable": true
    },
    {
      "name": "checked",
      "type": "boolean",
      "required": false,
      "description": "Whether the box is checked.",
      "bindable": true
    },
    {
      "name": "disabled",
      "type": "boolean",
      "required": false,
      "description": "Disables the control.",
      "bindable": true
    },
    {
      "name": "required",
      "type": "boolean",
      "required": false,
      "description": "Requires the box to be checked.",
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
      "description": "Fires when the checked state changes.",
      "detail": "{ checked: boolean }"
    }
  ],
  "tokens": [
    "--chikmik-input-fg",
    "--chikmik-focus-ring",
    "--chikmik-space-xs",
    "--chikmik-font-family-body"
  ],
  "states": [
    "default",
    "disabled"
  ],
  "examples": [
    {
      "title": "Include EMEA",
      "props": {
        "label": "Include EMEA",
        "checked": true,
        "name": "emea"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab focuses the checkbox. Space toggles it.",
  "accessibility": "The control is form-associated and uses a visible label.",
  "a2uiExample": {
    "id": "checkbox",
    "component": "Checkbox",
    "label": "Include EMEA",
    "checked": true,
    "name": "emea"
  }
} as const;
