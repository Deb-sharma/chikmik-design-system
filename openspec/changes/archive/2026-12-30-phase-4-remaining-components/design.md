# Design

## Context

See proposal.md for motivation. This change adds requirements to `lit-elements`, `component-contracts`, and `a2ui-catalog`.

No application code exists yet. Apply only after phases 1 through 3 land. Archive earlier changes first so modified capability paths exist under `openspec/specs/`.

Carry forward: same contract and generator path, A2UI-free elements, adapters in catalog, plain CSS, token-only styling, check installed A2UI types before writing adapter code.

## Goals / Non-Goals

**Goals:**

- Finish the planned core component set, one group at a time
- Keep definition of done identical to earlier components
- Make Form, Modal, Tabs, and Icon safe for model-composed screens

**Non-Goals:**

- Security domain catalog
- Remaining demo pages and inspector
- Evals and release

## Decisions

### Group order

Implement in this order so later groups can use earlier ones:

1. Display: KpiTile, Alert
2. Input: Checkbox, RadioGroup
3. Containers: Tabs, Modal, Form
4. Icons: Icon
5. Charts: BarChart, DonutChart

Form needs Checkbox, RadioGroup, Select, DateRange, and Button. Modal needs a title and can contain Form. Stop after each group only if the user asks; the phase plan still lists every group.

### Form and shadow DOM

A native `<form>` in a shadow root does not collect slotted fields. Form MUST gather values from slotted Chikmik inputs itself. Tests cover submit and reset with every input type, including slotted fields, and Form inside Modal.

Submit emits one typed event with all values. Reset restores defaults and clears the error summary.

### Modal and user action

Build on native `<dialog>`. Require a title. Trap focus, close on Escape, return focus to the opener.

Catalog adapters MUST NOT open Modal from a model payload alone. Opening requires a user action such as a Button click. This matches the prompt and A2UI user-activation rules.

A2UI basic catalog Modal uses `trigger` and `content` children. Follow that shape where it fits: a trigger child and a content child, plus a required title.

### Tabs

ARIA tabs pattern. Arrow, Home, and End keys. Selected tab can be data-bound. Panels are child components.

### Icon

Vendor a small Lucide subset as inline SVG. Include the Lucide licence. `currentColor` and size tokens. Catalog prop is a name enum, never raw SVG.

Fixed names: search, close, check, alert, info, calendar, chevron-up, chevron-down, chevron-left, chevron-right, download, refresh, filter, user, shield. Catalog enum values MUST be UAX #31, so use names such as `chevronDown` rather than hyphenated ids.

### Charts

Reuse the ForecastChart rules: used ECharts modules only, token colors read in code, redraw on theme and resize, table view, text-only tooltips, loading/empty/error.

### Catalog

All ten components stay in the core catalog. Security catalog waits until security-only components exist.

## Risks / Trade-offs

- [Form slotted fields] → Collect values in Form rather than relying on native shadow form submit.
- [Model-opened Modal] → Adapter requires a user action; tests cover the blocked case.
- [Hyphenated Lucide names] → Map to UAX #31 catalog names.
- [Ten components in one phase] → Tasks stay grouped; each group lands its own tests and docs.

## Migration Plan

No production consumers. Rollback is removing the ten components. Earlier slice and sales-page components stay.

## Open Questions

None. Icon source and group order are recorded as assumptions.
