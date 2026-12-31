# Tasks

## 1. Sales-page components

- [x] 1.1 Confirm phase 1 and phase 2 packages, generators, and slice components work, then verify phase 2 tests pass before adding phase 3 code
- [x] 1.2 Add contracts, elements, stories, tests, catalog entries, and adapters for Row, Column, Card, Text, and Button, then verify each meets the component definition of done
- [x] 1.3 Add DataTable with sorting, paging, and loading/empty/error states, then verify sort, page, empty, axe, and snapshot tests pass
- [x] 1.4 Update package READMEs and Storybook docs for the six components, then verify generated docs match the contracts

## 2. Validator

- [x] 2.1 Add `@chikmik/catalog/validator` that checks schema, known components, unique ids, and resolvable bindings, then verify valid sales-page JSON passes
- [x] 2.2 Collect and rewrite errors so each names location and problem, then verify unknown component, duplicate id, and bad binding cases return actionable messages
- [x] 2.3 Keep the validator entry free of browser imports, then verify a Node test imports `@chikmik/catalog/validator` and validates a payload
- [x] 2.4 Document validator usage in the catalog README, then verify the documented Node example runs

## 3. Sales demo page

- [x] 3.1 Scaffold `apps/demo` using only public package exports, then verify the app builds without private source imports
- [x] 3.2 Add recorded A2UI and mock sales data for the default sales page, then verify filters, ForecastChart, and DataTable render offline
- [x] 3.3 Add loading, empty, error, and invalid-output recordings, then verify each state is reachable on the sales page
- [x] 3.4 Add Playwright coverage for the sales page and its recorded states, then verify those tests pass
- [x] 3.5 Write the demo README and `docs/` guide for using the catalog in an app, then verify the documented demo command starts the sales page

## 4. Docs and decisions

- [x] 4.1 Update `docs/accessibility.md` for the six new components and sales page, then verify checked criteria and remaining gaps are listed
- [x] 4.2 Add decision records for collected validator errors and pulling sales-page components into phase 3, then verify each record names the rejected alternative

## 5. Phase 3 integration

- [x] 5.1 Run lint, unit tests, validator tests, demo Playwright tests, and Storybook build from a clean install, then verify CI-equivalent commands succeed
- [x] 5.2 Confirm the catalog still excludes the A2UI basic catalog and the validator entry still imports no browser code, then verify both checks pass

## Workflow follow-up

- Stop after phase 3, show changed files and test output, and wait for approval before phase 4.
- Archive phase 2 before applying phase 3 so modified capability specs exist under `openspec/specs/`.
- Propose phase 4 only after this plan is reviewed.
