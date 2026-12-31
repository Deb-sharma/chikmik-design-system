/* Generated from the Alert contract. Do not edit by hand. */
export const alertDocs = {
  "name": "Alert",
  "tag": "chikmik-alert",
  "description": {
    "use": "Use Alert to show a short status message, such as a save failure or a completed import.",
    "avoid": "Do not use Alert for a metric or a form field error summary. Use KpiTile or Form for those."
  },
  "props": [
    {
      "name": "status",
      "type": "string",
      "required": true,
      "description": "info, success, warning, or danger.",
      "bindable": true
    },
    {
      "name": "message",
      "type": "string",
      "required": true,
      "description": "Status text.",
      "bindable": true
    }
  ],
  "events": [],
  "tokens": [
    "--chikmik-color-status-info",
    "--chikmik-color-status-success",
    "--chikmik-color-status-warning",
    "--chikmik-color-status-danger",
    "--chikmik-color-text-primary",
    "--chikmik-space-sm",
    "--chikmik-font-family-body"
  ],
  "states": [
    "info",
    "success",
    "warning",
    "danger"
  ],
  "examples": [
    {
      "title": "Save failed",
      "props": {
        "status": "danger",
        "message": "Could not save the report."
      }
    }
  ],
  "slots": [],
  "cssParts": [],
  "keyboard": "Alert is not interactive.",
  "accessibility": "Status is available as text as well as colour.",
  "a2uiExample": {
    "id": "alert",
    "component": "Alert",
    "status": "danger",
    "message": "Could not save the report."
  }
} as const;
