# Proposal

## Why

Phase 2 can render three components, but models can still emit invalid A2UI and there is no console-shaped demo. Phase 3 adds a validator with actionable errors and a sales page built from recorded A2UI, plus the few extra components that page needs.

## What Changes

- Add `@chikmik/catalog/validator` that checks schema, known components, unique ids, and resolvable bindings. Errors MUST be readable enough for an LLM to act on. The validator entry MUST import no browser code.
- Start `apps/demo` with a sales console page: filters, 6 months of sales plus prediction, and a table. Use recorded A2UI and fictional mock data, including loading, empty, error, and invalid-output cases. No key or backend.
- Add only the extra components the sales page needs: `Row`, `Column`, `Card`, `Text`, `Button`, and `DataTable` with sorting and paging. Each meets the component definition of done.
- Keep remaining components for phase 4: KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, DonutChart.
- Use the core catalog for the sales page. A separate sales domain catalog can wait until sales-only components exist.
- Document the validator, demo sales page, and new components. Update accessibility docs and decision records.
- Depend on phase 1 and phase 2 landing first.

Out of scope: remaining phase 4 components, evals, other demo pages, inspector, live model mode, Changesets release, MCP wrapper.

Assumption recorded from review: phase 3 may add Row, Column, Card, Text, Button, and DataTable because the sales page cannot be built from the phase 2 slice alone.

## Capabilities

### New Capabilities

- `catalog-validation`: Validates A2UI payloads against the core catalog and returns errors a model can act on.
- `demo-app`: Offline demo host that renders recorded A2UI with mock data, starting with the sales page.

### Modified Capabilities

- `lit-elements`: Adds Row, Column, Card, Text, Button, and DataTable for the sales page.
- `component-contracts`: Adds contracts and generated outputs for those six components.
- `a2ui-catalog`: Adds generated catalog entries and adapters for those six components.

Main specs are still empty. These modified paths match the phase 2 change capabilities and should be archived after phase 2 lands.

## Impact

- New validator export on `@chikmik/catalog`.
- New `apps/demo` sales page and Playwright coverage for that page.
- Six additional elements, contracts, stories, and adapters.
- Later phases reuse the validator and demo host.
