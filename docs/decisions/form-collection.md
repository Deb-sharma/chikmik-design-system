# Form collection

## Choice

`chikmik-form` gathers values from slotted Chikmik inputs itself. A native form in the shadow root does not receive those fields, so submit builds one typed event from the slotted controls. Reset restores the values recorded when the fields first appear and clears the error summary.

## Alternative rejected

Rely on native form submit inside the shadow root. Slotted inputs stay outside that form, so their values would be missing from submit.
