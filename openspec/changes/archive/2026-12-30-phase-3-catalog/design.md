# Design

## Context

See proposal.md for motivation. Specs for this change are `catalog-validation`, `demo-app`, plus added requirements on `lit-elements`, `component-contracts`, and `a2ui-catalog`.

No application code exists yet. Apply only after phase 1 and phase 2 land. Main specs are still empty; archive phase 2 before applying phase 3 so modified capability paths exist under `openspec/specs/`.

Carry forward: npm only, Zod 3, plain CSS, A2UI-free elements, self-contained catalogs, placeholder `catalogId`, check installed A2UI types before writing catalog or validator code.

`@a2ui/web_core` `PayloadValidator` throws on the first failure. The prompt wants readable errors an LLM can act on. `@a2ui/web_core/validation` does not import Lit, but the package root depends on Lit. The validator entry must not import `@a2ui/web_core` or `@a2ui/lit`.

## Goals / Non-Goals

**Goals:**

- A Node-safe validator with collected, readable errors
- Sales demo page from recorded A2UI
- The six extra components the sales page needs

**Non-Goals:**

- Inspector, live model mode, other demo pages
- Remaining phase 4 components
- A separate sales domain catalog
- Mixing the A2UI basic catalog

## Decisions

### Validator

Implement `@chikmik/catalog/validator` as its own export. It may import `@a2ui/web_core/validation` after confirming that path stays free of Lit. It MUST NOT import the web_core package root.

Collect errors instead of stopping at the first throw. Rewrite messages to name the component id, path, and the correction, for example unknown component, duplicate id, or missing binding target.

Checks: envelope/schema, known components, unique ids, resolvable `@path` bindings, UAX #31 ids with no hyphens.

Alternative considered: reuse `PayloadValidator` errors unchanged. Rejected because it throws once and the messages are renderer-oriented.

### Sales page components

Add Row, Column, Card, Text, Button, and DataTable through the same contract, generator, element, adapter, story, and test path as phase 2.

Row and Column use `ChildList`. Card uses a single child. DataTable receives columns and rows as properties and never fetches.

Sales page composition:

```
Column root
  Row filters: Select, DateRange
  Card: ForecastChart
  Card: DataTable
```

Use core catalog only. ForecastChart already lives there.

### Demo host

`apps/demo` consumes public package exports only. Offline by default. Recorded A2UI JSON plus fictional mock data. Include loading, empty, error, and invalid-output recordings.

Renderer setup stays free of page globals. Use the installed `@a2ui/lit` surface APIs after checking types.

Playwright covers the sales page and its recorded states. Inspector and live mode wait for phase 6.

### Docs

Validator README section, demo README, Storybook pages for the six components, guide for using the catalog in an app, accessibility updates, decision records for validator error collection and sales-page component pull-forward.

## Risks / Trade-offs

- [Phase 2 specs are not archived] → Archive phase 2 before applying phase 3.
- [Pulling six components into phase 3 shrinks phase 4] → Phase 4 keeps the remaining groups only.
- [A2UI validator throws] → Catch and collect in the Chikmik wrapper.
- [Sales page needs layout] → Row/Column/Card land in this phase.

## Migration Plan

No production consumers. Rollback is removing the validator, demo sales page, and six components. Phase 2 slice stays.

## Open Questions

None. Sales-page component scope was decided in review.
