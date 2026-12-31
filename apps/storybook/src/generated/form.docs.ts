/* Generated from the Form contract. Do not edit by hand. */
export const formDocs = {
  "name": "Form",
  "tag": "chikmik-form",
  "description": {
    "use": "Use Form to group labelled fields and submit their values together.",
    "avoid": "Do not use Form as a page layout. Use Column to arrange sections that are not submitted together."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Form name.",
      "bindable": true
    },
    {
      "name": "children",
      "type": "childList",
      "required": true,
      "description": "Field and action component ids.",
      "bindable": false
    }
  ],
  "events": [
    {
      "name": "submit",
      "description": "Fires with every field value after a valid submit.",
      "detail": "{ values: Record<string, string> }"
    },
    {
      "name": "reset",
      "description": "Fires after the form resets.",
      "detail": "{}"
    }
  ],
  "tokens": [
    "--chikmik-color-status-danger",
    "--chikmik-space-md",
    "--chikmik-font-family-body",
    "--chikmik-focus-ring"
  ],
  "states": [
    "default",
    "invalid"
  ],
  "examples": [
    {
      "title": "Sales filters",
      "props": {
        "label": "Filters",
        "children": [
          "region",
          "apply"
        ]
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab moves through fields. Enter submits when focus is in a field.",
  "accessibility": "Fields keep their labels. Invalid submit shows an error summary.",
  "a2uiExample": {
    "id": "form",
    "component": "Form",
    "label": "Filters",
    "children": [
      "region",
      "apply"
    ]
  }
} as const;
