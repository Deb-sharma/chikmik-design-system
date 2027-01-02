# Accessibility

Phase 6 covers token contrast, the core components, and the demo pages: sales, security, chat, saved report, and gallery. Demo nav uses links and visible focus. The inspector renders JSON, data, events, and validator text as text. Chat surfaces sit in narrow message containers. Saved reports print without the inspector. Security confirm uses Modal, which opens only after a user action.

## Checked in this phase

| Criterion | How it was checked | Result |
| --- | --- | --- |
| 1.4.3 Contrast (Minimum) | Vitest contrast checks for body and secondary text on canvas and surface in light and dark themes | Pass at 4.5:1 or higher |
| 1.4.11 Non-text Contrast | Vitest contrast checks for default control borders on the adjacent surface in both themes | Pass at 3:1 or higher |
| 1.3.1 Info and Relationships | Select, TextField, Checkbox, and RadioGroup use visible labels. DateRange and RadioGroup use a fieldset and legend. DataTable and chart table views use header cells. Tabs use tab and tabpanel roles. Form uses a labelled form and an error summary list | Pass for the tested components |
| 2.1.1 Keyboard | Playwright keyboard tests change Select with typeahead, type in TextField, change DateRange with arrow keys, activate Button with Enter, sort DataTable, change RadioGroup and Tabs with arrows, and close Modal with Escape | Pass for the tested paths |
| 2.1.2 No Keyboard Trap | Modal uses native `dialog.showModal()`, which keeps focus inside the open dialog and releases it on Escape | Pass for the tested Modal path |
| 2.4.3 Focus Order | Modal returns focus to the opener after Escape | Pass for the tested Modal path |
| 2.4.6 Headings and Labels | Playwright checks labelled Select, TextField, DateRange, Button, DataTable, Checkbox, RadioGroup, Tabs, Modal title, Form, and Icon | Pass for the tested surfaces |
| 2.4.7 Focus Visible | Component CSS uses `--chikmik-focus-ring` on interactive controls, including Checkbox, RadioGroup, Tabs, Modal, Form, and chart toggles | Present; not measured by axe |
| 3.3.1 Error Identification | Invalid Form submit lists required-field messages in an error summary, including an empty required TextField | Pass for the tested Form path |
| 4.1.2 Name, Role, Value | axe-core on labelled Select, TextField, DateRange, ForecastChart, layout, Text, Button, DataTable, KpiTile, Alert, Checkbox, RadioGroup, and Icon | No violations reported |
| 1.1.1 Non-text Content | Charts expose the title as the accessible name. Table views expose the same values as text. Decorative icons are `aria-hidden`. Meaningful icons use a label | Pass for the tested chart and icon states |
| 1.4.1 Use of Color | Alert shows the status word as text as well as colour | Pass for the tested Alert states |

## WCAG 2.2 AA criteria not yet verified

These criteria apply to the library as a whole. Automated tests in this phase do not fully verify them.

- 1.2.x Time-based media (if media is added later)
- 1.3.2 Meaningful Sequence
- 1.3.3 Sensory Characteristics
- 1.3.4 Orientation
- 1.3.5 Identify Input Purpose
- 1.4.2 Audio Control
- 1.4.4 Resize Text
- 1.4.5 Images of Text
- 1.4.10 Reflow
- 1.4.12 Text Spacing
- 1.4.13 Content on Hover or Focus
- 2.1.4 Character Key Shortcuts
- 2.2.1 Timing Adjustable
- 2.2.2 Pause, Stop, Hide
- 2.3.1 Three Flashes or Below Threshold
- 2.4.1 Bypass Blocks
- 2.4.2 Page Titled
- 2.4.4 Link Purpose (In Context)
- 2.4.5 Multiple Ways
- 2.4.11 Focus Not Obscured (Minimum)
- 2.5.1 Pointer Gestures
- 2.5.2 Pointer Cancellation
- 2.5.3 Label in Name
- 2.5.4 Motion Actuation
- 2.5.7 Dragging Movements
- 2.5.8 Target Size (Minimum)
- 3.1.1 Language of Page
- 3.2.1 On Focus
- 3.2.2 On Input
- 3.2.3 Consistent Navigation
- 3.2.4 Consistent Identification
- 3.2.6 Consistent Help
- 3.3.2 Labels or Instructions
- 3.3.3 Error Suggestion
- 3.3.4 Error Prevention (Legal, Financial, Data)
- 3.3.7 Redundant Entry
- 3.3.8 Accessible Authentication (Minimum)
- 4.1.3 Status Messages

Known gaps: native date inputs vary by browser; chart tooltips are canvas text and are not exposed as live regions; chart colour is not the only encoding because a table view is available, but that pairing is not covered by axe; reflow at 320 CSS pixels is not covered by an automated test; Modal focus trap relies on native dialog behaviour and is not asserted beyond Escape and focus return; print layout for saved reports is checked by CSS hiding chrome, not by an automated print snapshot; chat reflow in a narrow message container is present but not measured at 320 CSS pixels.
