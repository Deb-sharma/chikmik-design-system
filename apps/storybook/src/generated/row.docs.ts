/* Generated from the Row contract. Do not edit by hand. */
export const rowDocs = {
  "name": "Row",
  "tag": "chikmik-row",
  "description": {
    "use": "Use Row to place related controls side by side, such as sales filters, and wrap them when the container is narrow.",
    "avoid": "Do not use Row to stack a chart above a table. Use Column for vertical sections."
  },
  "props": [
    {
      "name": "children",
      "type": "childList",
      "required": true,
      "description": "Component ids laid out from start to end.",
      "bindable": false
    }
  ],
  "events": [],
  "tokens": [
    "--chikmik-space-sm",
    "--chikmik-font-family-body"
  ],
  "states": [
    "default"
  ],
  "examples": [
    {
      "title": "Filter row",
      "props": {
        "children": [
          "region",
          "period"
        ]
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab moves through the controls inside the row in document order.",
  "accessibility": "The row is a layout container. Child controls keep their own labels.",
  "a2uiExample": {
    "id": "row",
    "component": "Row",
    "children": [
      "region",
      "period"
    ]
  }
} as const;
