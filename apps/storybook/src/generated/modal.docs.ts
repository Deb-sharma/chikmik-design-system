/* Generated from the Modal contract. Do not edit by hand. */
export const modalDocs = {
  "name": "Modal",
  "tag": "chikmik-modal",
  "description": {
    "use": "Use Modal for a titled dialog that a person opens, such as editing a sales note.",
    "avoid": "Do not open Modal from a model payload alone. A user action such as a Button click must open it."
  },
  "props": [
    {
      "name": "title",
      "type": "string",
      "required": true,
      "description": "Dialog title.",
      "bindable": true
    },
    {
      "name": "trigger",
      "type": "child",
      "required": true,
      "description": "Component id that opens the dialog.",
      "bindable": false
    },
    {
      "name": "content",
      "type": "child",
      "required": true,
      "description": "Component id rendered inside the dialog.",
      "bindable": false
    }
  ],
  "events": [
    {
      "name": "close",
      "description": "Fires when the dialog closes.",
      "detail": "{}"
    }
  ],
  "tokens": [
    "--chikmik-card-bg",
    "--chikmik-card-border",
    "--chikmik-card-radius",
    "--chikmik-space-md",
    "--chikmik-font-family-body",
    "--chikmik-focus-ring"
  ],
  "states": [
    "closed",
    "open"
  ],
  "examples": [
    {
      "title": "Edit note",
      "props": {
        "title": "Edit note",
        "trigger": "openNote",
        "content": "noteForm"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Escape closes the dialog. Focus stays inside while it is open and returns to the opener.",
  "accessibility": "The dialog requires a title. A model cannot open it without a user action.",
  "a2uiExample": {
    "id": "modal",
    "component": "Modal",
    "title": "Edit note",
    "trigger": "openNote",
    "content": "noteForm"
  }
} as const;
