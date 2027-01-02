<div align="center">

# Chikmik

**A machine-readable design system for consoles, product UIs, and AI-composed screens.**

Tokens, component contracts, Lit elements, and an A2UI core catalog share one source of truth.
A host validates a model payload, then renders it. The model composes JSON. The host stays in charge of data, validation, and the screen.

<br />

[![CI](https://github.com/Deb-sharma/chikmik-design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/Deb-sharma/chikmik-design-system/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![npm](https://img.shields.io/npm/v/@chikmik/catalog?label=%40chikmik%2Fcatalog)](https://www.npmjs.com/package/@chikmik/catalog)
[![A2UI](https://img.shields.io/badge/A2UI-1.0%20core%20catalog-5b4dff)](packages/catalog/README.md)
[![WCAG](https://img.shields.io/badge/WCAG-2.2%20AA-0a7)](docs/accessibility.md)

<br />

[Quick start](#quick-start) ·
[Choose a path](#choose-your-path) ·
[Components](#core-catalog) ·
[Theming](#tokens-and-theming) ·
[Architecture](#architecture) ·
[Contribute](#contribute) ·
[Docs](#documentation-map)

</div>

---

## What Chikmik is

Chikmik is an open source design system you can use in a console or any other UI. Each component has a contract that says when to use it, when to pick something else, and which props, events, tokens, and states it supports. Developers, docs, and language models all read that same contract. From it we generate the TypeScript types, Storybook pages, and core catalog JSON.

| You want to… | Use |
| --- | --- |
| Build a console with known components | `@chikmik/tokens` + `@chikmik/elements` |
| Render a generated or recorded screen | those packages plus `@chikmik/catalog` |
| Prompt a model to compose a screen | contracts, catalog JSON, `@chikmik/catalog/host` |
| Score whether a model can use the catalog | `@chikmik/evals` and `@chikmik/catalog/validator` |

Elements receive data through properties. Hosts own fetching, routing, auth, and model calls.

**Catalog id:** `https://chikmik.com/catalogs/core/v1`  
**Current library version:** `0.3.0`  
Catalog v1 is independent of the npm package version.

---

## Choose your path

Pick the shortest path that matches the job. Each path links to a guided section below.

```mermaid
flowchart TD
  start["Start here"] --> q1{"What are you building?"}
  q1 -->|"A product UI with known layout"| elements["Path A · Use elements"]
  q1 -->|"A host that renders model or recorded JSON"| catalog["Path B · Mount a catalog surface"]
  q1 -->|"An agent that composes screens"| llm["Path C · Prompt a model"]
  q1 -->|"A change to Chikmik itself"| contrib["Path D · Contribute"]
  elements --> storybook["Open Storybook"]
  catalog --> demo["Open the demo"]
  llm --> evals["Run catalog evals"]
  contrib --> generate["Edit a contract, then generate"]
```

| Path | Time to first screen | Start with |
| --- | --- | --- |
| **A · Product UI** | A few minutes | [Use elements in an app](#path-a--use-elements-in-an-app) |
| **B · Generated screens** | After Path A | [Mount a catalog surface](#path-b--mount-a-catalog-surface) |
| **C · Model or agent** | After Path B | [Let a model compose a screen](#path-c--let-a-model-compose-a-screen) |
| **D · Contributor** | After clone | [Contribute](#contribute) |

---

## Quick start

**Requirements:** Node 22 or later, and npm. Use npm only. Commit `package-lock.json`. CI installs with `npm ci`.

### Clone this repository

```bash
git clone https://github.com/Deb-sharma/chikmik-design-system.git
cd chikmik-design-system
npm install
```

Then open the local apps:

```bash
npm run storybook   # http://127.0.0.1:6006
npm run demo        # http://127.0.0.1:4178
npm run starter     # http://127.0.0.1:4179
```

Storybook is the component and token reference. The demo is the reference host: sales, security, chat, saved report, gallery, and an inspector. The starter is a vanilla product form that imports published-style package exports.

Hosted Storybook, after GitHub Pages is enabled for this repository: [https://deb-sharma.github.io/chikmik-design-system/](https://deb-sharma.github.io/chikmik-design-system/).

### Install the published libraries

```bash
npm install @chikmik/tokens @chikmik/elements
```

For generated screens, also install the catalog:

```bash
npm install @chikmik/tokens @chikmik/elements @chikmik/catalog
```

Published packages:

| Package | npm | Role |
| --- | --- | --- |
| [`@chikmik/tokens`](https://www.npmjs.com/package/@chikmik/tokens) | `0.3.0` | DTCG tokens, light and dark CSS, TypeScript constants |
| [`@chikmik/contracts`](https://www.npmjs.com/package/@chikmik/contracts) | `0.3.0` | Zod contracts and generators |
| [`@chikmik/elements`](https://www.npmjs.com/package/@chikmik/elements) | `0.3.0` | A2UI-free Lit elements |
| [`@chikmik/catalog`](https://www.npmjs.com/package/@chikmik/catalog) | `0.3.0` | Core catalog, adapters, host helpers, validator |

---

## See it running

### Storybook

```bash
npm run storybook
```

Open [http://127.0.0.1:6006](http://127.0.0.1:6006).

1. Open **Tokens / Reference** for token names, tiers, and light and dark values.
2. Open a component page. The docs and stories are generated from the contract.
3. Switch every listed state, including `loading`, `empty`, and `error` on data components.
4. Check light and dark. Charts redraw when the theme changes.

### Demo

```bash
npm run demo
```

Open [http://127.0.0.1:4178](http://127.0.0.1:4178). `/` opens the sales page.

| Route | What to try |
| --- | --- |
| `#/sales` | Filters, forecast chart, and table on recorded A2UI |
| `#/security` | Alerts, severity filter, and a confirm dialog that opens after a user action |
| `#/chat` | Two generated screens in one thread, each with its own data model |
| `#/report` | Saved layout, data snapshot, time, and catalog id. Print hides the inspector |
| `#/gallery` | Published components with a theme switch |

Use **Default**, **Loading**, **Empty**, **Error**, and **Invalid** to switch recorded states. The inspector shows A2UI JSON, the data model, events, and the validator result as text.

Optional live mode keeps the model key on a local Node server:

```bash
CHIKMIK_DEMO_API_KEY=... npm run demo:live
```

Without a key, live mode stays off and recorded pages still work. The key never enters the browser bundle.

---

## Path A — Use elements in an app

Use this path when your app already owns layout, routing, and data. Tokens and elements are enough.

### 1. Import tokens and elements

```ts
import "@chikmik/tokens/css";
import "@chikmik/elements";
```

Import one element when the app needs only that control:

```ts
import "@chikmik/tokens/css";
import "@chikmik/elements/select";
```

### 2. Set the theme

```html
<html data-theme="light">
```

Use `data-theme="light"` or `data-theme="dark"` on `document.documentElement` or on a surface wrapper. Light values also live on `:root`.

### 3. Create an element, pass properties, listen for events

```html
<link rel="stylesheet" href="node_modules/@chikmik/tokens/dist/css/tokens.css" />
<script type="module">
  import "@chikmik/elements/select";

  const select = document.createElement("chikmik-select");
  select.label = "Region";
  select.value = "emea";
  select.options = [
    { value: "emea", label: "EMEA" },
    { value: "amer", label: "AMER" },
  ];
  select.addEventListener("change", (event) => {
    console.log(event.detail.value);
  });
  document.body.append(select);
</script>
```

HTML tags are `chikmik-<name>`, for example `chikmik-select` and `chikmik-bar-chart`. Catalog names stay hyphen-free: `Select`, `BarChart`.

### 4. Follow the runtime rules

- Pass every value through properties.
- Handle `loading`, `empty`, and `error` on data components.
- Render all data as text, including chart tooltips.
- Listen for typed `CustomEvent`s. They bubble and are composed.
- Keep inputs keyboard operable. Meet WCAG 2.2 AA.

Guided next step: open Storybook, copy a story’s props, and mount that element in your app.

---

## Path B — Mount a catalog surface

Use this path when a model, a recording, or a saved report supplies the screen as JSON.

### 1. Read, optionally repair, then validate

`@chikmik/catalog/host` and `@chikmik/catalog/validator` import no browser code. A server or model loop can check a payload before it reaches the page.

```js
import {
  catalogPrompt,
  normalizePayload,
  readSurface,
  validatePayload,
} from "@chikmik/catalog/host";
import { mountSurface } from "@chikmik/catalog";

const prompt = catalogPrompt();
const repaired = normalizePayload(modelPayload);
const surface = readSurface(repaired);
const check = validatePayload(repaired);
```

`normalizePayload` can flatten nested component maps, repair hyphenated ids, map common aliases such as Button `text` to `label`, drop unknown properties, and fill a missing required display field from the component id. Repair never marks an invalid payload as valid.

### 2. Mount only a valid tree

```html
<div id="surface"></div>
<script type="module">
  import { mountSurface } from "@chikmik/catalog";

  const result = mountSurface(
    document.querySelector("#surface"),
    {
      components: [
        { id: "root", component: "Column", children: ["title", "region"] },
        { id: "title", component: "Text", text: "Sales" },
        {
          id: "region",
          component: "Select",
          label: "Region",
          value: { "@path": "/filters/region" },
          options: { "@path": "/filters/regionOptions" },
        },
      ],
      dataModel: {
        filters: {
          region: "emea",
          regionOptions: [
            { value: "emea", label: "EMEA" },
            { value: "amer", label: "AMER" },
          ],
        },
      },
    },
    { theme: "light" },
  );

  if (!result.ok) {
    for (const error of result.errors) {
      console.log(`${error.path}: ${error.message}`);
    }
  }
</script>
```

`mountSurface` loads tokens and elements, sets `data-theme` when asked, validates the payload, and replaces the host tree. An invalid payload is not rendered. Show the validator errors as text.

You can also call `renderCatalogTree` after importing tokens and elements yourself.

### 3. Bind host data

Use a literal for static copy. Bind live host values with `{ "@path": "/filters/region" }`. Instance ids use letters, numbers, or underscores, and contain no hyphens. Trees start at `root` unless the host says otherwise.

The validator also accepts A2UI 1.0 messages: `createSurface`, `updateComponents`, and `updateDataModel`. The demo records that message form.

### 4. Keep surfaces independent

Give each generated surface its own data model and event listener. The chat demo does this for two messages on one page. Layout elements use container queries so a screen stays usable in a narrow container.

A saved report stores layout, data snapshot, saved time, and catalog id. Render it read-only.

Full host checklist: [`docs/use-catalog-in-an-app.md`](docs/use-catalog-in-an-app.md). The demo in `apps/demo` uses public exports only.

---

## Path C — Let a model compose a screen

The model returns JSON. It does not emit HTML, CSS, or JavaScript. The host validates, then renders.

```mermaid
sequenceDiagram
  participant Host
  participant Model
  participant Validator
  participant Catalog

  Host->>Host: Load catalog id, prompt text, and data model
  Host->>Model: System prompt plus the user request
  Model-->>Host: A2UI JSON only
  Host->>Validator: validatePayload(payload)
  alt invalid
    Validator-->>Host: errors with path and correction
    Host->>Model: Optional repair turn with those errors
  else valid
    Host->>Catalog: mountSurface or renderCatalogTree
    Catalog-->>Host: Lit adapter tree
    Host->>Host: Show the screen and listen for events
  end
```

### What to give the model

Start from `catalogPrompt()` in `@chikmik/catalog/host`. That text is built from the generated core catalog. Include:

1. The catalog id from `@chikmik/catalog/catalog-id`.
2. The generated catalog JSON, or the contract list with use and avoid text.
3. The allowed component names. Tell the model to use only those names.
4. The rule that instance ids contain no hyphens.
5. The binding form `{ "@path": "/filters/region" }` when host data exists.
6. The data model the host will actually supply.
7. The instruction to return JSON only.

Prefer contract use and avoid text over free-form UI instructions. That text is the machine-readable choice rule. Example from Select:

- Use Select when a person must choose one value from a short labelled list, such as a region or status filter.
- Use DateRange for start and end dates. Select is for one value from a short labelled list.

How to write that wording: [`docs/contract-descriptions.md`](docs/contract-descriptions.md).

### What the model should return

A valid payload is either a `{ components, dataModel }` object or A2UI 1.0 messages:

```json
[
  {
    "version": "1.0",
    "createSurface": {
      "surfaceId": "sales",
      "catalogId": "https://chikmik.com/catalogs/core/v1",
      "dataModel": {
        "filters": {
          "region": "emea",
          "regionOptions": [
            { "value": "emea", "label": "EMEA" },
            { "value": "amer", "label": "AMER" }
          ]
        }
      }
    }
  },
  {
    "version": "1.0",
    "updateComponents": {
      "surfaceId": "sales",
      "components": [
        { "id": "root", "component": "Column", "children": ["region"] },
        {
          "id": "region",
          "component": "Select",
          "label": "Region",
          "value": { "@path": "/filters/region" },
          "options": { "@path": "/filters/regionOptions" }
        }
      ]
    }
  }
]
```

Rules the model follows:

- Use only core catalog names listed in [Core catalog](#core-catalog).
- Give every component a unique id with no hyphens.
- Bind live host values with `@path`. Use a literal only for static copy.
- Provide a trigger the user can activate before Modal opens.
- Pick Icon by name from the fixed list.
- Bind host-provided series on ForecastChart. The chart draws the series it receives.

### How the host checks the result

`validatePayload` checks A2UI version `1.0`, catalog id when present, known component names, unique UAX #31 ids with no hyphens, resolvable child ids, resolvable `@path` bindings, and catalog array item types.

Each error has a `path` and a `message` a model can act on. Example:

```text
Binding "/filters/region" cannot be resolved. Add that path to the data model or pass a literal value.
```

A repair loop can send those errors back to the model. Render a tree only after validation succeeds. Render model text as text.

### Measure first-try quality

```bash
CHIKMIK_EVAL_API_KEY=... npm run evals
```

If the key is unset, the command prints `Skipping evals: CHIKMIK_EVAL_API_KEY is not set.` and exits 0. CI uses that skip path. Details: [`docs/run-evals.md`](docs/run-evals.md).

---

## Core catalog

The core catalog is self-contained. Catalog component ids contain no hyphens. Adapters in `@chikmik/catalog` wrap the Lit elements. A host can import `@chikmik/elements` without loading A2UI.

| Kind | Catalog name | Tag | Use when |
| --- | --- | --- | --- |
| Layout | `Row` | `chikmik-row` | Related controls sit side by side and wrap in a narrow container |
| Layout | `Column` | `chikmik-column` | Page sections stack in order |
| Layout | `Card` | `chikmik-card` | One section sits on a surface |
| Content | `Text` | `chikmik-text` | A short host-provided label or sentence |
| Content | `Icon` | `chikmik-icon` | One named glyph from the fixed list |
| Content | `KpiTile` | `chikmik-kpi-tile` | One labelled metric |
| Content | `Alert` | `chikmik-alert` | A short status message |
| Input | `Select` | `chikmik-select` | One value from a short labelled list |
| Input | `TextField` | `chikmik-text-field` | One labelled free-text value |
| Input | `DateRange` | `chikmik-date-range` | A start date and an end date |
| Input | `Checkbox` | `chikmik-checkbox` | One labelled on or off choice |
| Input | `RadioGroup` | `chikmik-radio-group` | One labelled option from a short list |
| Input | `Button` | `chikmik-button` | One labelled action |
| Input | `Form` | `chikmik-form` | Labelled fields submit together |
| Structure | `Tabs` | `chikmik-tabs` | Related panels share one view |
| Structure | `Modal` | `chikmik-modal` | A titled dialog a person opens |
| Data | `DataTable` | `chikmik-data-table` | Host-provided rows, with sorting and paging |
| Data | `ForecastChart` | `chikmik-forecast-chart` | Actuals, a prediction, and bands over time |
| Data | `BarChart` | `chikmik-bar-chart` | Labelled values compared side by side |
| Data | `DonutChart` | `chikmik-donut-chart` | Parts of a whole |

**Icon names:** `search`, `close`, `check`, `alert`, `info`, `calendar`, `chevronUp`, `chevronDown`, `chevronLeft`, `chevronRight`, `download`, `refresh`, `filter`, `user`, `shield`. Decorative icons set `decorative` to true. Meaningful icons need a label.

**Charts** read token values in code, redraw on theme change and resize, and offer a table view. Data components expose `loading`, `empty`, and `error`. ForecastChart draws host-provided series.

Each contract also records when to pick a nearby component instead. Storybook shows the generated use and avoid text for every component.

---

## Tokens and theming

Tokens have three tiers:

1. **Primitive** tokens hold raw colour, spacing, and type.
2. **Semantic** tokens alias primitives. Hosts override this tier.
3. **Component** tokens alias semantic tokens. Elements use semantic and component tokens.

```css
@import "@chikmik/tokens/css";

body {
  background: var(--chikmik-color-bg-canvas);
  color: var(--chikmik-color-text-primary);
  font-family: var(--chikmik-font-family-body);
}

.console {
  --chikmik-color-bg-canvas: var(--brand-canvas);
}
```

Set `data-theme="light"` or `data-theme="dark"` on the document or on a surface wrapper. A gallery or chat surface can switch theme without changing the rest of the page. Override semantic variables such as `--chikmik-color-bg-canvas` on a host wrapper.

Token sources live in `packages/tokens/tokens/`. Generated CSS and TypeScript come from `npm run build:tokens`. Light and dark values are listed in Storybook under **Tokens / Reference**.

Styling in this repository is plain CSS and custom properties.

---

## Architecture

```mermaid
flowchart TB
  subgraph sources [Source of truth]
    tokensJson["DTCG token JSON"]
    contracts["Zod component contracts"]
  end

  subgraph generated [Generated outputs]
    css["CSS variables and TS constants"]
    types["TypeScript prop types"]
    storybookDocs["Storybook docs and stories"]
    catalogJson["core.catalog.json"]
  end

  subgraph runtime [Runtime packages]
    tokens["@chikmik/tokens"]
    elements["@chikmik/elements"]
    catalog["@chikmik/catalog"]
    validator["@chikmik/catalog/validator"]
  end

  tokensJson --> css --> tokens
  contracts --> types
  contracts --> storybookDocs
  contracts --> catalogJson
  tokens --> elements
  elements --> catalog
  catalogJson --> catalog
  catalogJson --> validator
```

Generation is one way. Edit a contract or token source, then run `npm run generate`. CI fails when generated output is stale.

```mermaid
flowchart LR
  tokens["@chikmik/tokens"] --> elements["@chikmik/elements"]
  tokens --> catalog["@chikmik/catalog"]
  elements --> catalog
  contracts["@chikmik/contracts"] --> catalog
  catalog --> validator["validator / host"]
  tokens --> storybook["apps/storybook"]
  elements --> storybook
  contracts --> storybook
  tokens --> demo["apps/demo"]
  catalog --> demo
  validator --> demo
  catalog --> evals["evals"]
  contracts --> evals
```

| Layer | Responsibility |
| --- | --- |
| Contracts | One Zod contract per component: name, tag, use, avoid, props, events, tokens, states, examples |
| Elements | Lit custom elements. Tags are `chikmik-<name>`. No A2UI imports |
| Catalog | Generated JSON Schema, adapters, `renderCatalogTree`, `mountSurface`, production `CATALOG_ID` |
| Host helpers | Node-safe `readSurface`, `catalogPrompt`, `normalizePayload`, `validatePayload` |
| Hosts | Data, routing, model calls, theme, and event handling |

Deeper design notes: [`docs/architecture.md`](docs/architecture.md). Decision records live in [`docs/decisions/`](docs/decisions/).

---

## Package map

| Path | Package | Status |
| --- | --- | --- |
| `packages/tokens` | `@chikmik/tokens` | DTCG 2025.10 tokens, themes, generated CSS and TS. Publishable `0.3.0`. |
| `packages/contracts` | `@chikmik/contracts` | Contracts and generators for the core set. Publishable `0.3.0`. |
| `packages/elements` | `@chikmik/elements` | Core Lit elements. Publishable `0.3.0`. |
| `packages/catalog` | `@chikmik/catalog` | Core catalog, adapters, validator, host helpers, `mountSurface`. Publishable `0.3.0`. |
| `apps/storybook` | `@chikmik/storybook` | Token reference and generated component pages. Private. |
| `apps/demo` | `@chikmik/demo` | Reference host. Private. |
| `apps/starter` | `@chikmik/starter` | Vanilla product form using public package exports. Private. |
| `evals` | `@chikmik/evals` | Golden prompts and a first-try validity runner. Private. |

### Public exports

| Export | What it gives you |
| --- | --- |
| `@chikmik/tokens` | Token names, tiers, and resolved light and dark values |
| `@chikmik/tokens/css` | `tokens.css` with light and dark custom properties |
| `@chikmik/tokens/reference` | Token reference JSON |
| `@chikmik/contracts` | Contract schema, published contracts, generated prop types |
| `@chikmik/elements` | All core custom elements and their event detail types |
| `@chikmik/elements/select` | One element entry, for example Select. Other elements use the same pattern, such as `@chikmik/elements/text-field` |
| `@chikmik/catalog` | Core catalog, adapters, `renderCatalogComponent`, `renderCatalogTree`, `mountSurface` |
| `@chikmik/catalog/catalog-id` | Production `CATALOG_ID` |
| `@chikmik/catalog/validator` | Node-safe `validatePayload` |
| `@chikmik/catalog/host` | Node-safe `readSurface`, `catalogPrompt`, `normalizePayload`, `validatePayload` |

The production catalog id lives only in `packages/catalog/src/catalog-id.ts`.

---

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install workspace dependencies |
| `npm ci` | Clean install from `package-lock.json` |
| `npm run lint` | ESLint, including undeclared imports |
| `npm run generate` | Generate types, Storybook docs, and the core catalog |
| `npm run check:generated` | Fail if generated files are stale |
| `npm test` | Package tests, including browser tests |
| `npm run typecheck` | TypeScript strict check |
| `npm run build:tokens` | Build CSS variables and TypeScript constants |
| `npm run storybook` | Start Storybook at http://127.0.0.1:6006 |
| `npm run build:storybook` | Build the static Storybook |
| `npm run demo` | Start the demo at http://127.0.0.1:4178 |
| `npm run demo:live` | Start the demo with optional live model mode |
| `npm run starter` | Start the vanilla starter at http://127.0.0.1:4179 |
| `npm run evals` | Run catalog evals, or skip cleanly when no key is set |
| `npm run changeset` | Record a version bump for the next release |
| `npm run version` | Apply pending Changesets and bump package versions |
| `npm run release` | Build the libraries and publish them |

Local browser tests need Playwright browsers once:

```bash
npx playwright install
```

A full local check that matches CI:

```bash
npm ci
npm run build:tokens
npm run generate
npm run build -w @chikmik/elements
npm run build -w @chikmik/catalog
npm run lint
npm run check:generated
npm test
npm run typecheck
npm run build:storybook
```

---

## Contribute

Issues and pull requests on [GitHub](https://github.com/Deb-sharma/chikmik-design-system) are the way in. Land work on `main` through a pull request with green CI. Full notes: [`CONTRIBUTING.md`](CONTRIBUTING.md).

### First contribution loop

1. Fork and clone the repository.
2. Run `npm install`, then `npm run storybook` and `npm run demo`.
3. Make the change in source files. Contracts and token JSON are the source of truth.
4. Run `npm run generate` after a contract change, and `npm run build:tokens` after a token change.
5. Run `npm run lint`, `npm run check:generated`, `npm test`, and `npm run typecheck`.
6. Open a pull request against `main`.

### Add a component

Follow [`docs/add-a-component.md`](docs/add-a-component.md):

1. Write one contract in `packages/contracts/src/contracts/`. Include name, tag, use and avoid guidance, props, events, tokens, states, and examples.
2. Export the contract from `packages/contracts/src/index.ts` and add it to the `contracts` array.
3. Run `npm run generate -w @chikmik/contracts`.
4. Implement the Lit element in `packages/elements`. Keep it A2UI-free. Use semantic and component tokens only.
5. Add an adapter in `packages/catalog` that maps catalog props onto the element and forwards events.
6. Add keyboard tests, an axe check, light and dark snapshots, a catalog adapter test, and Storybook coverage for every state.
7. Run `npm run check -w @chikmik/contracts`, `npm test`, and `npm run build:storybook`.

Write use and avoid text for a model: [`docs/contract-descriptions.md`](docs/contract-descriptions.md).

### Project rules that reviews check

- Components use semantic and component tokens. Light and dark themes both work.
- Each component has one contract. Catalog, types, and docs are generated from it.
- Elements stay independent of A2UI. Adapters live in `packages/catalog`.
- Elements receive data through properties.
- Data renders as text.
- Data components handle `loading`, `empty`, and `error`.
- Events are typed `CustomEvent`s with `bubbles` and `composed`.
- Inputs are form-associated and work with the keyboard.
- Canvas charts redraw on theme change and resize, and offer a table view.
- Catalog component ids contain no hyphens.
- `@chikmik/catalog/validator` imports no browser code.
- Each package declares every dependency it imports.
- Local package dependencies use explicit version ranges.
- `zod` stays on `^4.6.7` and is imported from `"zod"`.

### Version a user-facing change

```bash
npx changeset
```

Commit the generated markdown file with the change. The four library packages version together.

---

## Accessibility

Chikmik targets WCAG 2.2 AA, including WCAG 2.1 AA. Automated checks cover token contrast, labelled controls, keyboard paths, axe scans, and Form error identification for the tested components and demo pages.

Some criteria are present in the UI and still lack a full automated test, including reflow at 320 CSS pixels, text spacing, and several page-level criteria. The current list of verified checks and remaining gaps is in [`docs/accessibility.md`](docs/accessibility.md).

Known product notes:

- Native date inputs vary by browser.
- Chart tooltips are canvas text. The table view exposes the same values as text.
- Modal uses native `dialog.showModal()`. Escape closes it and returns focus to the opener.

---

## Release

`main` is the release branch. The four libraries publish together. Current published version: `0.3.0`.

1. Land the change on `main` with green CI.
2. Run `npx changeset` for user-facing changes.
3. Run `npm run version` and `npm install`, then commit the version bump.
4. Tag the release commit, for example `v0.3.0`.
5. Log in to npm, then run `npm run release`.

`@chikmik/storybook`, `@chikmik/demo`, and `@chikmik/evals` are private.

Use `https://chikmik.com/catalogs/core/v1` in prompts, payloads, and saved reports. Catalog v1 stays stable across `0.x` library releases unless a later catalog version is published.

---

## Current boundaries

These items are designed for, and still later work:

- Domain catalogs such as sales or security on top of core
- Compatibility tests for a previous major catalog version
- MCP App wrapper around the renderer
- Application backends, auth, and real data queries

Chikmik is MIT licensed. See [`LICENSE`](LICENSE). Vendored Icon glyphs include a Lucide subset under the ISC license in [`packages/elements/LICENSE.lucide.txt`](packages/elements/LICENSE.lucide.txt).

---

## FAQ

<details>
<summary><strong>Can I use Chikmik without a model?</strong></summary>

Yes. Path A uses tokens and elements only. A2UI and `@chikmik/catalog` are optional.

</details>

<details>
<summary><strong>Why does the model return JSON?</strong></summary>

The host validates a known catalog, then renders trusted elements. That keeps generated screens on the same components, tokens, and accessibility rules as hand-built screens.

</details>

<details>
<summary><strong>Why do catalog ids have no hyphens?</strong></summary>

Catalog names follow UAX #31. HTML tags may contain hyphens, so `Select` maps to `chikmik-select`. Payload instance ids such as `region` or `sales_table` also contain no hyphens.

</details>

<details>
<summary><strong>Where do I restyle a host app?</strong></summary>

Override semantic CSS variables on a host wrapper, and set `data-theme`. Storybook **Tokens / Reference** lists the names.

</details>

<details>
<summary><strong>What happens if a payload is invalid?</strong></summary>

`validatePayload` returns errors with a path and a message. `mountSurface` clears the host and skips rendering. Show those errors as text. You may send them back to the model for a repair turn.

</details>

<details>
<summary><strong>Why did CI fail on generated files?</strong></summary>

Types, Storybook pages, and `core.catalog.json` are generated. Edit the contract, run `npm run generate`, and commit the generated output.

</details>

<details>
<summary><strong>Do evals need a key in CI?</strong></summary>

No. Unset `CHIKMIK_EVAL_API_KEY` and `npm run evals` skips cleanly. Unit tests score fixture responses with a fake provider.

</details>

---

## Documentation map

| Document | Read it when |
| --- | --- |
| [`docs/architecture.md`](docs/architecture.md) | You want the system design, host loop, and LLM consumption rules |
| [`docs/use-catalog-in-an-app.md`](docs/use-catalog-in-an-app.md) | You are wiring a host to the catalog |
| [`docs/add-a-component.md`](docs/add-a-component.md) | You are adding a component |
| [`docs/contract-descriptions.md`](docs/contract-descriptions.md) | You are writing use and avoid text |
| [`docs/run-evals.md`](docs/run-evals.md) | You are scoring model output |
| [`docs/accessibility.md`](docs/accessibility.md) | You need WCAG checks and remaining gaps |
| [`docs/decisions/`](docs/decisions/) | You need the recorded design choices |
| [`packages/tokens/README.md`](packages/tokens/README.md) | You are consuming tokens |
| [`packages/contracts/README.md`](packages/contracts/README.md) | You are generating from contracts |
| [`packages/elements/README.md`](packages/elements/README.md) | You are mounting Lit elements |
| [`packages/catalog/README.md`](packages/catalog/README.md) | You are using the catalog, validator, or host helpers |
| [`apps/demo/README.md`](apps/demo/README.md) | You are running the reference host |
| [`apps/starter/README.md`](apps/starter/README.md) | You are running the vanilla product starter |
| [`evals/README.md`](evals/README.md) | You are running golden prompts |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | You are opening a pull request |
| [`SECURITY.md`](SECURITY.md) | You are reporting a vulnerability |

---

<div align="center">

**Chikmik** · tokens · contracts · elements · catalog

[Storybook locally](#storybook) · [Demo locally](#demo) · [Architecture](docs/architecture.md) · [GitHub](https://github.com/Deb-sharma/chikmik-design-system)

</div>
