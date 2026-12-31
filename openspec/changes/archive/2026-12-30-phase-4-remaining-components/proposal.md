# Proposal

## Why

Phases 2 and 3 cover the sales-page slice, but hosts and models still lack the rest of the core component set. Phase 4 adds the remaining components, one group at a time, using the same contract, element, adapter, and definition-of-done path.

## What Changes

- Add remaining core components, each with contract, element, tokens, stories for every state, unit and keyboard tests, axe, visual snapshots in both themes, catalog entry, and adapter test.
- Implement groups in this order: display (`KpiTile`, `Alert`), input (`Checkbox`, `RadioGroup`), containers (`Tabs`, `Modal`, `Form`), icons (`Icon`), charts (`BarChart`, `DonutChart`).
- Checkbox and RadioGroup are form-associated. RadioGroup supports arrow keys and has a group label.
- Tabs follow the ARIA tabs pattern with arrow, Home, and End keys. The selected tab can be data-bound.
- Modal builds on native `<dialog>`, traps focus, closes on Escape, returns focus to the opener, and requires a title. A model cannot open a modal without a user action.
- Form provides labels, required fields, validation messages, and an error summary. Submit emits one typed event with all values. Test submit and reset with every input, including slotted fields. A form also works inside a Modal.
- Icon uses a small Lucide-based set: search, close, check, alert, info, calendar, chevrons, download, refresh, filter, user, shield. Include the licence. Use `currentColor` and size tokens. Decorative icons are hidden from screen readers; meaningful ones require a label. Models pick an icon by name and never supply SVG markup.
- BarChart and DonutChart follow the chart rules: token colors, redraw on theme change and resize, table view, text-only tooltips, and loading/empty/error states.
- Keep components in the core catalog. Do not start the security domain catalog in this phase.
- Document the new components, update accessibility docs, and add decision records.
- Depend on phases 1 through 3 landing first.

Out of scope: evals, remaining demo pages, inspector, live model mode, Changesets release, security catalog, MCP wrapper.

Assumptions: Lucide is the icon source; remaining demo pages wait for phase 6 even after these components exist.

## Capabilities

### New Capabilities

- None. This phase extends existing component, contract, and catalog capabilities.

### Modified Capabilities

- `lit-elements`: Adds KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart.
- `component-contracts`: Adds contracts and generated outputs for those ten components.
- `a2ui-catalog`: Adds generated catalog entries and adapters for those ten components.

Main specs are still empty. These modified paths match earlier change capabilities and should be archived after phases 2 and 3 land.

## Impact

- Ten additional elements, contracts, stories, tests, and adapters.
- Core catalog grows to the full planned component set.
- Later evals and demo pages can use the complete core catalog.
