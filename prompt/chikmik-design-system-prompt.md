# Build chikmik-design-system

You are building a new repo, `chikmik-design-system`: a Lit custom element library with design tokens and machine-readable component contracts. An LLM will later compose screens from these components using A2UI 1.0.

## Scope

In scope: tokens, Lit components, contracts, A2UI catalog, validator, Storybook, a demo app, tests, catalog evals.
Out of scope: the application, backend services, data queries, forecasting, authentication, MCP server. These live elsewhere or come later.

## Consumers

Several consoles, a copilot chat and chat reports will use this library, and they upgrade at different times. Design for this from phase 1:

- **Direct use:** consoles can use `@chikmik/elements` without A2UI or an LLM.
- **Catalogs:** a `core` catalog, plus domain catalogs (`sales` first, `security` later) that build on it. Each agent sees only the catalogs it needs.
- **Chat:** components work in narrow containers. Use container queries, and support several independent surfaces on one page.
- **Reports:** a saved report holds the layout, a data snapshot, the time and the catalog version. It renders read-only and prints cleanly.
- **Theming:** a console can override semantic tokens without forking components.
- **Compatibility:** saved layouts from the previous major catalog version must still render. Test this in CI once a second version exists.
- **Other hosts:** keep the renderer setup free of page globals, so it can later be wrapped as an MCP App. Do not build the wrapper now.

## Read before coding

- A2UI 1.0 spec: https://a2ui.org/specification/v1.0-a2ui/
- Custom catalogs: https://a2ui.org/guides/defining-your-own-catalog/
- Design Tokens 2025.10: https://www.designtokens.org/tr/2025.10/

Check the installed versions and type definitions of `@a2ui/lit` and `@a2ui/web_core`. Do not write A2UI code from memory. If the docs and the packages disagree, tell me.

## Stack

npm workspaces (commit `package-lock.json`, use `npm ci` in CI), TypeScript (strict), Lit 3, Zod (exported to JSON Schema), Style Dictionary, Apache ECharts (import only the modules used), Storybook, Vitest browser mode, Playwright, axe-core, Changesets.

Use npm only, not pnpm or Yarn. Each package declares every dependency it imports, and a lint rule rejects undeclared imports. Changesets must update the version ranges between local packages (npm does not support `workspace:*`).

## Layout

```text
packages/
  tokens/      @chikmik/tokens     DTCG JSON -> CSS variables and TS constants
  contracts/   @chikmik/contracts  one Zod contract per component
  elements/    @chikmik/elements   Lit components
  catalog/     @chikmik/catalog    generated A2UI catalog, adapters, validator
apps/storybook/
apps/demo/
evals/
```

## Rules

1. Tokens have three tiers: primitive, semantic, component. Components use only semantic and component tokens. No hard-coded colours, spacing or fonts. Support light and dark themes.
2. Each component has one contract with: name, tag, description (when to use and when not to), props, events, tokens, states and examples. Generate the catalog, types and docs from it. Never hand-edit generated files.
3. Elements do not depend on A2UI. Adapters in `catalog` connect them.
4. Elements receive data through properties. They never fetch.
5. Render all data as text. No `unsafeHTML`, `innerHTML` or `eval`, including in chart tooltips.
6. Components with data handle `loading`, `empty` and `error`. Events are typed `CustomEvent`s with `bubbles` and `composed`.
7. Inputs are form-associated and work with the keyboard. Meet WCAG 2.2 AA.
8. Canvas charts read token values in code and redraw on theme change and resize. Each chart offers a table view.
9. A2UI component ids contain no hyphens.

10. Meet WCAG 2.2 AA, including all 2.1 AA criteria. List any criterion not verified by an automated test.
11. The validator has its own entry point, `@chikmik/catalog/validator`, which imports no browser code.

## Documentation

Write docs in the same phase as the code. A phase is not finished without them.

- Root README: what the repo is, setup, commands, package map, how to release.
- README per package: install, exports, a working example.
- Storybook page per component, generated from its contract: when to use and not use it, props, events, slots, CSS parts, tokens, states, keyboard behaviour, accessibility notes, A2UI JSON example.
- Storybook token reference for both themes.
- Guides in `docs/`: add a component, theming, use the catalog in an app, run evals, write contract descriptions for an LLM.
- `docs/accessibility.md`: each WCAG criterion that applies, how it was checked, and known gaps.
- `docs/decisions/`: a short record for each major choice.
- CI fails if generated docs are out of date, a public export has no description, or a documented example does not validate.

## Components

Names are `Chikmik<Name>`, tags are `chikmik-<name>`.

- Layout: Row, Column, Card
- Display: Text, KpiTile, Alert
- Input: Select, DateRange, Button, Checkbox, RadioGroup
- Containers: Tabs, Modal, Form
- Icons: Icon
- Data: DataTable (sorting, paging)
- Charts: ForecastChart (actuals, prediction, lower and upper band; also `insufficient-history` state), BarChart, DonutChart

### Notes on specific components

- **Checkbox, RadioGroup:** form-associated. RadioGroup supports arrow keys and has a group label.
- **Tabs:** several panels, ARIA tabs pattern, arrow, Home and End keys. Selected tab can be data-bound.
- **Modal:** build on native `<dialog>`. Trap focus, close on Escape, return focus to the opener, require a title. The LLM cannot open a modal without a user action.
- **Form:** labels, required fields, validation messages and an error summary. Submit emits one typed event with all values. A native `<form>` in a shadow root does not collect slotted fields, so test submit and reset with every input. A form also works inside a Modal.
- **Icon:** a small set of inline SVGs (search, close, check, alert, info, calendar, chevrons, download, refresh, filter, user, shield) from one openly licensed set such as Lucide, with the licence included. Use `currentColor` and size tokens. Decorative icons are hidden from screen readers; meaningful ones require a label. The LLM picks an icon by name from a fixed list and never supplies SVG markup.

## Demo app

`apps/demo` shows the library working the way a console would use it. It installs only the public package exports.

- **Pages:** sales console (filters, 6 months of sales plus prediction, table), security console (alerts, severity filter, confirm dialog), chat with generated screens inside messages, saved report (read-only and print), component gallery with theme switch.
- **Inspector:** shows the A2UI JSON, data model, events and validator result beside each generated screen.
- **Offline by default:** recorded A2UI responses and clearly fictional mock data, including loading, empty, error and invalid-output cases. No key or backend needed. The forecast values are mock data, not computed.
- **Optional live mode:** a small local Node server calls the model. The key comes from an environment variable and never reaches the browser.
- **Tests:** Playwright covers each page.

## Phases

Stop after each phase. Show me what changed and the test output, then wait for my approval.

1. **Foundation:** monorepo, tokens with both themes, lint, CI, Storybook, a `.cursor/rules` file with the rules above.
2. **Vertical slice:** contract format and generators, then Select, DateRange and ForecastChart end to end, including catalog entry, adapter, stories and tests.
3. **Catalog:** validator (schema, known components, unique ids, resolvable bindings) with readable errors an LLM can act on. Start `apps/demo` with the sales page from recorded A2UI and mock data.
4. **Remaining components,** one group at a time.
5. **Evals:** at least 20 golden prompts in YAML with `must_include`, `must_bind` and `must_not_include`. A runner with a swappable model provider, the key read from an environment variable. Report first-try validity and pass rate. Skip cleanly with a clear message when no key is set.
6. **Demo:** finish the remaining demo pages and the inspector.
7. **Release:** Changesets, versioned `catalogId`, README with usage.

## Definition of done for each component

Contract, element, tokens, stories for every state, unit and keyboard tests, axe check, visual snapshots in both themes, catalog entry, adapter test.

## How to work

- Before phase 1, list your assumptions and questions.
- Use `https://example.com/catalogs/chikmik/v1` as a placeholder `catalogId` and tell me where to change it.
- Never skip, delete or weaken a test to make it pass.
- Say clearly when something is unfinished or unverified.

Start with your questions and the plan for phase 1.
