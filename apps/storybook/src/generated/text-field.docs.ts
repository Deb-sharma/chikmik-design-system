/* Generated from the TextField contract. Do not edit by hand. */
export const textFieldDocs = {
  "name": "TextField",
  "tag": "chikmik-text-field",
  "description": {
    "use": "Use TextField when a person must enter one labelled free-text value, such as a search query or account name.",
    "avoid": "Do not use TextField for a date range, one value from a list, or long multi-line copy. Use DateRange, Select, or a later Textarea for those."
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
      "description": "Current text value.",
      "bindable": true
    },
    {
      "name": "name",
      "type": "string",
      "required": false,
      "description": "Form field name.",
      "bindable": false
    },
    {
      "name": "type",
      "type": "string",
      "required": false,
      "description": "Input type: text, email, password, or search.",
      "bindable": false
    },
    {
      "name": "placeholder",
      "type": "string",
      "required": false,
      "description": "Hint shown when the value is empty.",
      "bindable": true
    },
    {
      "name": "required",
      "type": "boolean",
      "required": false,
      "description": "Requires a non-empty value.",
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
      "description": "Fires when the text value changes.",
      "detail": "{ value: string }"
    }
  ],
  "tokens": [
    "--chikmik-input-bg",
    "--chikmik-input-fg",
    "--chikmik-input-border",
    "--chikmik-input-radius",
    "--chikmik-color-status-danger",
    "--chikmik-focus-ring",
    "--chikmik-space-xs",
    "--chikmik-space-sm",
    "--chikmik-font-family-body",
    "--chikmik-font-size-body"
  ],
  "states": [
    "default",
    "disabled",
    "invalid"
  ],
  "examples": [
    {
      "title": "Account name",
      "props": {
        "label": "Account name",
        "value": "Northwind",
        "name": "account",
        "type": "text"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab focuses the labelled input. Typing updates the value.",
  "accessibility": "The control is form-associated and uses a visible label. Automated axe checks cover the default labelled state.",
  "a2uiExample": {
    "id": "textField",
    "component": "TextField",
    "label": "Account name",
    "value": "Northwind",
    "name": "account",
    "type": "text"
  }
} as const;
