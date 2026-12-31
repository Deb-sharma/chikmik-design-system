/* Generated from the Icon contract. Do not edit by hand. */
export const iconDocs = {
  "name": "Icon",
  "tag": "chikmik-icon",
  "description": {
    "use": "Use Icon to show one named glyph from the fixed list: search, close, check, alert, info, calendar, chevronUp, chevronDown, chevronLeft, chevronRight, download, refresh, filter, user, shield.",
    "avoid": "Do not pass SVG markup. Models pick an icon by name only. Decorative icons must set decorative true. Meaningful icons need a label."
  },
  "props": [
    {
      "name": "name",
      "type": "string",
      "required": true,
      "description": "Icon name from the fixed list.",
      "bindable": true
    },
    {
      "name": "label",
      "type": "string",
      "required": false,
      "description": "Accessible name for a meaningful icon.",
      "bindable": true
    },
    {
      "name": "decorative",
      "type": "boolean",
      "required": false,
      "description": "Hides the icon from screen readers.",
      "bindable": true
    },
    {
      "name": "size",
      "type": "string",
      "required": false,
      "description": "sm or md.",
      "bindable": true
    }
  ],
  "events": [],
  "tokens": [
    "--chikmik-color-text-primary",
    "--chikmik-space-md",
    "--chikmik-space-lg"
  ],
  "states": [
    "default",
    "decorative"
  ],
  "examples": [
    {
      "title": "Search",
      "props": {
        "name": "search",
        "label": "Search",
        "decorative": false,
        "size": "md"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Icon is not interactive.",
  "accessibility": "Decorative icons are hidden from screen readers. Meaningful icons require a label. Models pick a name only.",
  "a2uiExample": {
    "id": "icon",
    "component": "Icon",
    "name": "search",
    "label": "Search",
    "decorative": false,
    "size": "md"
  }
} as const;
