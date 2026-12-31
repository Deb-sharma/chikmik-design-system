/* Generated from the Card contract. Do not edit by hand. */
export const cardDocs = {
  "name": "Card",
  "tag": "chikmik-card",
  "description": {
    "use": "Use Card to group one section, such as a forecast chart or a sales table, on a surface.",
    "avoid": "Do not use Card as a page layout. Use Column or Row to arrange several sections."
  },
  "props": [
    {
      "name": "child",
      "type": "child",
      "required": true,
      "description": "Component id rendered inside the card.",
      "bindable": false
    }
  ],
  "events": [],
  "tokens": [
    "--chikmik-card-bg",
    "--chikmik-card-border",
    "--chikmik-card-radius",
    "--chikmik-space-md"
  ],
  "states": [
    "default"
  ],
  "examples": [
    {
      "title": "Chart card",
      "props": {
        "child": "chart"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab reaches the content inside the card.",
  "accessibility": "The card groups one section on a surface. The child keeps its own accessible name.",
  "a2uiExample": {
    "id": "card",
    "component": "Card",
    "child": "chart"
  }
} as const;
