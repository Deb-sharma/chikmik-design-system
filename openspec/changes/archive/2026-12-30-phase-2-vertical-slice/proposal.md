# Proposal

## Why

Phase 1 can ship tokens, but hosts and models still have no machine-readable components to compose. Phase 2 proves the contract-to-element-to-catalog path on three hard components so later components can follow the same pattern.

## What Changes

- Define one Zod contract per component in `@chikmik/contracts`: name, tag, when to use and when not to, props, events, tokens, states, and examples.
- Generate TypeScript types, A2UI catalog entries, and Storybook docs from those contracts. Never hand-edit generated files. CI fails if generated output is stale.
- Implement `Select`, `DateRange`, and `ForecastChart` as Lit elements that consume semantic and component tokens, receive data through properties, and do not depend on A2UI.
- Add catalog entries and adapters for those three components in a self-contained core catalog. Do not mix in the A2UI basic catalog.
- Keep the prompt component names `Select`, `DateRange`, and `ForecastChart`. Follow A2UI property shapes where they fit, such as bindable values and labels.
- Put `ForecastChart` in the core catalog. It is not sales-only.
- Meet the component definition of done: contract, element, tokens, stories for every state, unit and keyboard tests, axe, visual snapshots in both themes, catalog entry, adapter test.
- Document the new packages, generated Storybook pages, guides for adding a component and writing contract descriptions for an LLM, accessibility updates, and decision records.
- Depend on phase 1 landing first: tokens, workspace, lint, CI, and Storybook.

Out of scope: validator, demo sales page, remaining components, evals, full demo, Changesets release, MCP wrapper.

Assumptions recorded here: keep `Select` and `DateRange` rather than A2UI basic-catalog names `ChoicePicker` and `DateTimeInput`; a phase 2 surface may use one of the three slice components as `root`; layout components wait for phase 4.

## Capabilities

### New Capabilities

- `component-contracts`: Machine-readable component contracts and generated types, docs, and catalog source.
- `lit-elements`: A2UI-free Lit components that hosts can use directly, starting with Select, DateRange, and ForecastChart.
- `a2ui-catalog`: Self-contained core catalog entries and adapters that connect A2UI payloads to Chikmik elements.

### Modified Capabilities

- None. Main specs are still empty; `design-tokens` remains in the phase 1 change until that change is archived.

## Impact

- Fills `packages/contracts`, `packages/elements`, and `packages/catalog`.
- Adds Lit 3, `@a2ui/lit`, `@a2ui/web_core`, Apache ECharts modules used by ForecastChart, Vitest browser mode, Playwright, and axe-core.
- Storybook gains generated component pages.
- Later phases reuse the contract format, generators, adapter pattern, and definition of done.
