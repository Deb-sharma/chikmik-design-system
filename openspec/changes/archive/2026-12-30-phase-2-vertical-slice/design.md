# Design

## Context

See proposal.md for motivation. Specs for this change are `component-contracts`, `lit-elements`, and `a2ui-catalog`.

The repo still has no application code. Phase 1 is planned and not implemented. Apply this change only after phase 1 lands: workspace, tokens, lint, CI, and Storybook.

Constraints carried forward:

- npm only, TypeScript strict, Zod `^3.25.76` from `"zod"`, `zod-to-json-schema`
- Plain CSS in Lit `css` literals
- Elements do not depend on A2UI
- Self-contained Chikmik catalogs
- Placeholder `catalogId` in one module
- Check installed `@a2ui/lit` and `@a2ui/web_core` types before writing adapter code. Do not write A2UI code from memory. If docs and packages disagree, stop and report it.

Current published versions observed earlier: `@a2ui/lit@0.17.3`, `@a2ui/web_core@0.19.1`. Re-check at apply time.

## Goals / Non-Goals

**Goals:**

- A contract format and generators that later components reuse
- Three end-to-end components with adapters and generated docs
- Direct element use and catalog use of the same elements

**Non-Goals:**

- Validator and demo sales page
- Layout components, unless a missing `root` container blocks the slice
- Mixing A2UI basic catalog widgets
- Implementing before phase 1 is approved

## Decisions

### Contract as source of truth

Each component gets one Zod contract in `@chikmik/contracts`. The contract holds catalog-facing metadata and the prop/event schema. Generators emit:

- TypeScript types
- Storybook docs pages
- A2UI catalog component entries

JSON Schema comes from `zod-to-json-schema`, matching the A2UI packages. Bindable catalog props use A2UI dynamic types from the installed `@a2ui/web_core` v1.0 exports.

Alternative considered: hand-written catalog JSON. Rejected because the prompt requires generation from contracts.

### Elements stay A2UI-free

`@chikmik/elements` exports Lit components only. They use semantic and component CSS variables, container queries where width matters, and typed `CustomEvent`s with `bubbles` and `composed`.

Adapters live in `@chikmik/catalog`. They wrap elements. Elements do not extend `A2uiLitElement`. `@a2ui/lit` re-exports that class from `@a2ui/web_core/universal`; adapters may use `@a2ui/lit` for surface rendering, after checking installed types.

Alternative considered: implement components as `A2uiLitElement`. Rejected because hosts must use elements without A2UI.

### Naming

Keep `Select`, `DateRange`, and `ForecastChart`. Tags are `chikmik-select`, `chikmik-date-range`, and `chikmik-forecast-chart`. Catalog type names have no hyphens. Follow A2UI property shapes where they fit: `label`, bindable `value`, option lists.

Do not rename to `ChoicePicker` or `DateTimeInput`. Those names belong to the basic catalog this project is not mixing in.

### ForecastChart

Import only the ECharts modules used. Read chart colors from tokens in code. Redraw on theme change and resize. Provide a table view. Render tooltip content as text. Support `loading`, `empty`, `error`, and `insufficient-history`. Forecast values in stories and later demos are mock data.

`ForecastChart` belongs to the core catalog.

### Catalog runtime

Generate a core catalog document with `protocolVersion` `1.0`, `$id` equal to `catalogId`, and `$defs.anyComponent`. Child references use A2UI `ComponentId` / `ChildList` types where a component has children. The three slice components may have no children.

A phase 2 surface can use `Select`, `DateRange`, or `ForecastChart` as `root`. Layout components wait for phase 4.

Renderer setup must not rely on page globals, so a later MCP App wrapper stays possible. Do not build that wrapper now.

### Tests and docs

Definition of done per component: contract, element, tokens, stories for every state, unit and keyboard tests, axe, visual snapshots in both themes, catalog entry, adapter test.

Vitest browser mode for component tests. Playwright for Storybook visual snapshots if that is the project's browser runner. axe-core on each slice component.

Docs in this phase: package READMEs, generated Storybook pages, `docs/` guides for adding a component and writing contract descriptions for an LLM, accessibility updates, decision records for contract generation, adapter wrapping, and component naming.

CI fails if generated docs are stale, a public export has no description, or a documented example does not validate.

## Risks / Trade-offs

- [Phase 1 is not built yet] → Do not apply phase 2 until phase 1 is approved.
- [A2UI docs and packages can drift] → Read installed types at apply time and report disagreements.
- [ForecastChart is the riskiest slice component] → Keep mock data, table view, and insufficient-history in the first chart stories.
- [No layout components in the catalog] → Allow a slice component as `root` until phase 4 adds Row and Column.
- [Select date widgets are accessibility-heavy] → Keyboard tests and axe are required before the phase is done.

## Migration Plan

No production consumers. Rollback is reverting the phase 2 packages. Phase 1 tokens stay in place.

## Open Questions

None that change this plan. Component names follow the build prompt.
