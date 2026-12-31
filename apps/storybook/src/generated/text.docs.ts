/* Generated from the Text contract. Do not edit by hand. */
export const textDocs = {
  "name": "Text",
  "tag": "chikmik-text",
  "description": {
    "use": "Use Text to show a short host-provided label or sentence, such as a page title.",
    "avoid": "Do not use Text for a chart, a table, or a control. Pass the words as text. Do not pass markup."
  },
  "props": [
    {
      "name": "text",
      "type": "string",
      "required": true,
      "description": "Visible text.",
      "bindable": true
    }
  ],
  "events": [],
  "tokens": [
    "--chikmik-color-text-primary",
    "--chikmik-font-family-body",
    "--chikmik-font-size-body"
  ],
  "states": [
    "default"
  ],
  "examples": [
    {
      "title": "Page title",
      "props": {
        "text": "Sales"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Text is not interactive.",
  "accessibility": "The value is rendered as text.",
  "a2uiExample": {
    "id": "text",
    "component": "Text",
    "text": "Sales"
  }
} as const;
