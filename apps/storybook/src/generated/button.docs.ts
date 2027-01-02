/* Generated from the Button contract. Do not edit by hand. */
export const buttonDocs = {
  "name": "Button",
  "tag": "chikmik-button",
  "description": {
    "use": "Use Button for one labelled action, such as applying filters or moving to the next table page.",
    "avoid": "Do not use Button for navigation between app pages or for choosing one value from a list. Use Select for a choice."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Visible button label.",
      "bindable": true
    },
    {
      "name": "type",
      "type": "string",
      "required": false,
      "description": "Button type: button, submit, or reset.",
      "bindable": false
    },
    {
      "name": "disabled",
      "type": "boolean",
      "required": false,
      "description": "Disables the button.",
      "bindable": true
    }
  ],
  "events": [
    {
      "name": "click",
      "description": "Fires when the button is activated.",
      "detail": "{ label: string }"
    }
  ],
  "tokens": [
    "--chikmik-button-bg",
    "--chikmik-button-fg",
    "--chikmik-button-border",
    "--chikmik-button-radius",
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
      "title": "Apply",
      "props": {
        "label": "Apply"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab focuses the button. Enter or Space activates it.",
  "accessibility": "The visible label is the accessible name. Automated axe checks cover the default labelled state.",
  "a2uiExample": {
    "id": "button",
    "component": "Button",
    "label": "Apply"
  }
} as const;
