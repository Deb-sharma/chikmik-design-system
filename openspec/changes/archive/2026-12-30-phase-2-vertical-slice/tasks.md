# Tasks

## 1. Dependencies and A2UI type check

- [x] 1.1 Confirm phase 1 workspace, tokens, lint, CI, and Storybook exist, then verify those packages build before adding phase 2 code
- [x] 1.2 Add Lit 3, `@a2ui/lit`, `@a2ui/web_core`, Vitest browser mode, Playwright, and axe-core, then verify `npm ls` shows one Zod 3 copy and the installed A2UI versions
- [x] 1.3 Read installed `@a2ui/lit` and `@a2ui/web_core` type definitions for catalog, adapter, and v1.0 schema exports, then verify any docs/package disagreement is written down before adapter code starts

## 2. Contracts and generators

- [x] 2.1 Define the contract format with name, tag, use and avoid guidance, props, events, tokens, states, and examples, then verify a sample contract validates
- [x] 2.2 Generate TypeScript types from contracts and verify the generated types match Select props
- [x] 2.3 Generate Storybook docs from contracts and verify CI fails when generated docs are stale
- [x] 2.4 Generate core catalog entries from contracts with `catalogId`, `protocolVersion` `1.0`, and no A2UI basic catalog mix-in, then verify Select, DateRange, and ForecastChart entries exist
- [x] 2.5 Write `@chikmik/contracts` README and `docs/` guides for adding a component and writing contract descriptions for an LLM, then verify the documented generate command runs

## 3. Select

- [x] 3.1 Write the Select contract and verify it includes when to use and when not to use
- [x] 3.2 Implement `chikmik-select` as a form-associated, labelled, token-styled element with no A2UI import, then verify a host can set options and value through properties
- [x] 3.3 Add Select keyboard tests, axe check, and light/dark visual snapshots, then verify those tests pass
- [x] 3.4 Add generated Select stories for every state and verify Storybook shows the contract docs page
- [x] 3.5 Add the Select adapter and adapter test, then verify catalog JSON renders Select and a change event reaches the host

## 4. DateRange

- [x] 4.1 Write the DateRange contract and verify it includes when to use and when not to use
- [x] 4.2 Implement `chikmik-date-range` with start and end properties, keyboard support, and token styling, then verify a host can set and read the range
- [x] 4.3 Add DateRange keyboard tests, axe check, and light/dark visual snapshots, then verify those tests pass
- [x] 4.4 Add generated DateRange stories for every state and verify Storybook shows the contract docs page
- [x] 4.5 Add the DateRange adapter and adapter test, then verify catalog JSON renders DateRange with bound values

## 5. ForecastChart

- [x] 5.1 Write the ForecastChart contract and verify it includes loading, empty, error, and insufficient-history states
- [x] 5.2 Implement `chikmik-forecast-chart` with actuals, prediction, bands, table view, token colors, and text-only tooltips, importing only used ECharts modules, then verify theme change and resize redraw the chart
- [x] 5.3 Add ForecastChart state tests, axe check, and light/dark visual snapshots, then verify insufficient-history does not draw a prediction band
- [x] 5.4 Add generated ForecastChart stories for every state, including table view, and verify Storybook shows the contract docs page
- [x] 5.5 Add the ForecastChart adapter and adapter test, then verify catalog JSON renders the chart from bound mock data

## 6. Package docs, accessibility, and decisions

- [x] 6.1 Write `@chikmik/elements` and `@chikmik/catalog` READMEs with install, exports, and a working example, then verify the examples match public exports
- [x] 6.2 Update `docs/accessibility.md` with checks run for the three components and remaining WCAG gaps, then verify both sections are present
- [x] 6.3 Add decision records for contract generation, adapter wrapping, and keeping Select/DateRange names, then verify each record names the rejected alternative

## 7. Phase 2 integration

- [x] 7.1 Run lint, unit tests, browser tests, catalog generation, and Storybook build from a clean install, then verify CI-equivalent commands succeed
- [x] 7.2 Confirm elements still work without `@chikmik/catalog` and the catalog does not register the A2UI basic catalog, then verify both checks pass

## Workflow follow-up

- Stop after phase 2, show changed files and test output, and wait for approval before phase 3.
- Do not apply this change until phase 1 is implemented and approved.
- Archive after review if the new capability specs should move into `openspec/specs/`.
