/* Generated from the DateRange contract. Do not edit by hand. */
export const dateRangeDocs = {
  "name": "DateRange",
  "tag": "chikmik-date-range",
  "description": {
    "use": "Use DateRange when a person must choose a start date and an end date, such as a reporting window.",
    "avoid": "Do not use DateRange for a single date, a time of day, or a list of unrelated dates."
  },
  "props": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Visible group label.",
      "bindable": true
    },
    {
      "name": "start",
      "type": "string",
      "required": false,
      "description": "Start date in YYYY-MM-DD.",
      "bindable": true
    },
    {
      "name": "end",
      "type": "string",
      "required": false,
      "description": "End date in YYYY-MM-DD.",
      "bindable": true
    },
    {
      "name": "disabled",
      "type": "boolean",
      "required": false,
      "description": "Disables both date fields.",
      "bindable": true
    }
  ],
  "events": [
    {
      "name": "change",
      "description": "Fires when the start or end date changes.",
      "detail": "{ start: string, end: string }"
    }
  ],
  "tokens": [
    "--chikmik-input-bg",
    "--chikmik-input-fg",
    "--chikmik-input-border",
    "--chikmik-input-radius",
    "--chikmik-focus-ring",
    "--chikmik-space-xs",
    "--chikmik-space-sm",
    "--chikmik-font-family-body",
    "--chikmik-font-size-body"
  ],
  "states": [
    "default",
    "disabled",
    "empty"
  ],
  "examples": [
    {
      "title": "Six month window",
      "props": {
        "label": "Period",
        "start": "2026-07-01",
        "end": "2026-12-31"
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Tab moves between Start and End. Native date fields accept keyboard entry and arrow keys.",
  "accessibility": "The group uses a fieldset and legend. Start and End each have a visible label.",
  "a2uiExample": {
    "id": "dateRange",
    "component": "DateRange",
    "label": "Period",
    "start": "2026-07-01",
    "end": "2026-12-31"
  }
} as const;
