# Modal user action

## Choice

Modal opens only after a user activates the trigger. The catalog adapter ignores an `open` flag on the payload. The dialog uses native `<dialog>`, a required title, Escape to close, and focus return to the opener. The catalog shape follows A2UI Modal: a `trigger` child and a `content` child.

## Alternative rejected

Open the dialog whenever a model payload sets an open state. That would let a generated screen show a modal with no user action.
