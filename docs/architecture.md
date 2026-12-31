# Chikmik architecture

Chikmik is a design system that a console can use directly, and that a language model can read as a catalog. Tokens, component contracts, Lit elements, and an A2UI 1.0 core catalog share one source of truth. A host validates a model payload, then renders it. The model never writes HTML.

This document describes the current repository after phases 1 through 6. Changesets publishing, a production catalog id, domain catalogs, and an MCP wrapper are still later work.

## What a consumer gets

| Consumer | Packages | What it does |
| --- | --- | --- |
| Console or app UI | `@chikmik/tokens`, `@chikmik/elements` | Mount Lit elements and pass data through properties. No A2UI and no model. |
| Generated screen host | tokens, elements, `@chikmik/catalog` | Validate A2UI, resolve bindings, render adapters. |
| Model or agent | contracts, generated catalog JSON, validator | Read component names, use/avoid text, JSON Schema, and correction errors. |
| Eval or CI | `@chikmik/evals`, validator | Score first-try validity and pass rate. Skip cleanly when no key is set. |

Elements never fetch. Hosts own data, routing, and model calls.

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

  subgraph hosts [Hosts]
    console["Console UI"]
    demo["Demo and chat host"]
    report["Saved report"]
    llm["LLM or agent"]
    evals["@chikmik/evals"]
  end

  tokensJson --> css --> tokens
  contracts --> types
  contracts --> storybookDocs
  contracts --> catalogJson
  tokens --> elements
  elements --> catalog
  catalogJson --> catalog
  catalogJson --> validator

  tokens --> console
  elements --> console
  tokens --> demo
  catalog --> demo
  validator --> demo
  catalog --> report
  validator --> report
  contracts --> llm
  catalogJson --> llm
  validator --> llm
  catalogJson --> evals
  validator --> evals
```

Generation is one way. Edit a contract or token source, then run `npm run generate`. Do not edit generated types, Storybook files, or catalog JSON by hand. CI fails when generated output is stale.

## Package layers

```mermaid
flowchart LR
  tokens["@chikmik/tokens"]
  contracts["@chikmik/contracts"]
  elements["@chikmik/elements"]
  catalog["@chikmik/catalog"]
  validator["validator entry"]
  storybook["apps/storybook"]
  demo["apps/demo"]
  evals["evals"]

  tokens --> elements
  tokens --> catalog
  elements --> catalog
  contracts --> catalog
  catalog --> validator
  tokens --> storybook
  elements --> storybook
  contracts --> storybook
  tokens --> demo
  elements --> demo
  catalog --> demo
  validator --> demo
  catalog --> evals
  contracts --> evals
  validator --> evals
```

| Package | Role |
| --- | --- |
| `@chikmik/tokens` | DTCG 2025.10 tokens in three tiers. Publishes `@chikmik/tokens/css` and TypeScript constants. |
| `@chikmik/contracts` | One Zod contract per component. Generates types, Storybook pages, and the core catalog. |
| `@chikmik/elements` | A2UI-free Lit elements. Tags are `chikmik-<name>`. |
| `@chikmik/catalog` | Generated core catalog, adapters, `renderCatalogTree`, and the placeholder `CATALOG_ID`. |
| `@chikmik/catalog/validator` | Node-safe `validatePayload`. Imports no browser code. |
| `@chikmik/storybook` | Token reference and generated component pages. |
| `@chikmik/demo` | Reference host: sales, security, chat, saved report, gallery, inspector, optional live mode. |
| `@chikmik/evals` | Golden prompts and a runner that scores model output against the catalog. |

Adapters live only in the catalog package. A host can import `@chikmik/elements` without loading A2UI.

## Token model

Tokens have three tiers:

1. Primitive tokens hold raw colour, spacing, and type.
2. Semantic tokens alias primitives. Hosts override this tier.
3. Component tokens alias semantic tokens. Elements use only semantic and component tokens.

Import `@chikmik/tokens/css`. Set `data-theme="light"` or `data-theme="dark"` on `document.documentElement` or on a surface wrapper. Override semantic variables such as `--chikmik-color-bg-canvas` on a host wrapper. Do not restyle a component by editing primitive tokens or forking the element.

Light values live on `:root`. Dark values apply under `[data-theme="dark"]`. A gallery or chat surface can switch theme without changing the rest of the page.

## Contracts as the machine-readable component API

Each published component has one contract with:

- `name` such as `Select` or `ForecastChart`
- `tag` such as `chikmik-select`
- `description.use` and `description.avoid`
- props, including whether a prop is bindable
- events and typed detail
- tokens, states, and examples

Catalog names follow UAX #31 and contain no hyphens. HTML tags may contain hyphens. Instance ids in a payload must not contain hyphens.

The use and avoid text is written for a model. Example from the Select contract:

- Use Select when a person must choose one value from a short labelled list, such as a region or status filter.
- Do not use Select for free text, multi-select, or a date range. Use DateRange for start and end dates.

`npm run generate -w @chikmik/contracts` writes:

- `packages/contracts/src/generated/types.ts`
- Storybook docs and stories
- `packages/catalog/src/generated/core.catalog.json`

The generated catalog is JSON Schema. Each component entry includes the use and avoid description, required props, and bindable fields that accept either a literal or `{ "@path": "/..." }`.

## Core catalog

The core catalog is self-contained. It does not register the A2UI basic catalog.

Published components:

| Kind | Components |
| --- | --- |
| Layout | Row, Column, Card |
| Content | Text, Icon, KpiTile, Alert |
| Input | Select, DateRange, Checkbox, RadioGroup, Button, Form |
| Structure | Tabs, Modal |
| Data | DataTable, ForecastChart, BarChart, DonutChart |

The placeholder catalog id is `https://example.com/catalogs/chikmik/v1`. It lives only in `packages/catalog/src/catalog-id.ts`. Replace it before the first release. Saved reports currently store this placeholder.

Modal opens only after a user activates its trigger. Icon accepts a name from the fixed list. Charts receive host-provided series. ForecastChart does not compute a forecast.

## How a host integrates Chikmik

### Direct element use

A console that already owns its layout can skip A2UI:

1. Install and import `@chikmik/tokens/css` and `@chikmik/elements`.
2. Set `data-theme`.
3. Create elements, set properties, and listen for composed `CustomEvent`s.

```html
<link rel="stylesheet" href="node_modules/@chikmik/tokens/dist/css/tokens.css" />
<script type="module">
  import "@chikmik/elements";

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

Pass every value through properties. Handle `loading`, `empty`, and `error` on data components. Render all data as text.

### Catalog host

A host that renders generated or recorded screens uses the catalog:

1. Import tokens, elements, and `@chikmik/catalog`.
2. Validate the payload with `@chikmik/catalog/validator`.
3. If valid, call `renderCatalogTree(components, dataModel, "root")`.
4. Listen for composed events on the rendered tree.
5. If invalid, show the validator errors as text and do not render a fake tree.

```js
import "@chikmik/tokens/css";
import { renderCatalogTree } from "@chikmik/catalog";
import { validatePayload } from "@chikmik/catalog/validator";

const payload = {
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
};

const result = validatePayload(payload);
if (result.ok) {
  document.body.append(renderCatalogTree(payload.components, payload.dataModel));
} else {
  for (const error of result.errors) {
    console.log(`${error.path}: ${error.message}`);
  }
}
```

The validator also accepts A2UI 1.0 messages: `createSurface`, `updateComponents`, and `updateDataModel`. The demo records that message form.

`apps/demo` is the reference host. It uses public exports only. See `docs/use-catalog-in-an-app.md`.

### Chat, reports, and several surfaces

- Give each generated surface its own data model and event listener. The chat demo does this for two messages on one page.
- Keep generated screens usable in a narrow container. Layout elements use container queries.
- A saved report stores layout, data snapshot, saved time, and catalog id. Render it read-only. Print CSS hides navigation and the inspector.
- Keep renderer setup free of page globals so a later MCP App wrapper can reuse it. That wrapper is not in this repository yet.

## How an LLM consumes Chikmik

The model composes a screen as JSON. It does not emit HTML, CSS, or JavaScript. The host remains the authority for data, validation, and rendering.

```mermaid
sequenceDiagram
  participant Host
  participant Model
  participant Validator
  participant Catalog

  Host->>Host: Load catalog JSON and contract use/avoid text
  Host->>Model: System prompt with catalog id, component guidance, and data model
  Model-->>Host: A2UI JSON only
  Host->>Validator: validatePayload(payload)
  alt invalid
    Validator-->>Host: errors with path and correction
    Host->>Model: Optional repair turn with those errors
  else valid
    Host->>Catalog: renderCatalogTree(components, dataModel)
    Catalog-->>Host: Lit adapter tree
    Host->>Host: Show screen and listen for events
  end
```

### What to give the model

Give the model only the catalogs that agent needs. Today that is the core catalog.

Include:

1. The catalog id from `@chikmik/catalog/catalog-id`.
2. The generated catalog JSON, or the contract list with use and avoid text.
3. The allowed component names. Tell the model not to invent names.
4. The rule that instance ids contain no hyphens.
5. The binding form `{ "@path": "/filters/region" }` when host data exists.
6. The data model the host will actually supply.
7. The instruction to return JSON only.

The eval runner builds this prompt in `evals/src/system-prompt.ts`:

```text
Compose an A2UI 1.0 payload for catalog https://example.com/catalogs/chikmik/v1.
Return JSON only. Use core catalog component names. Component ids must not contain hyphens.
Do not invent components. Bind host data with { "@path": "/path" } when a data model is provided.
Component guidance:
Select: Use Select when a person must choose one value from a short labelled list...
```

A host can send the same guidance. Prefer contract use/avoid text over free-form UI instructions. That text is the machine-readable choice rule.

### What the model should return

A valid payload is either a `{ components, dataModel }` object or A2UI 1.0 messages. Example:

```json
[
  {
    "version": "1.0",
    "createSurface": {
      "surfaceId": "sales",
      "catalogId": "https://example.com/catalogs/chikmik/v1",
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

Rules the model must follow:

- Use only core catalog names: `Select`, `DateRange`, `ForecastChart`, `Row`, `Column`, `Card`, `Text`, `Button`, `DataTable`, `KpiTile`, `Alert`, `Checkbox`, `RadioGroup`, `Tabs`, `Modal`, `Form`, `Icon`, `BarChart`, `DonutChart`.
- Give every component a unique id with no hyphens. Trees start at `root` unless the host says otherwise.
- Bind live host values with `@path`. Use a literal only for static copy.
- Do not invent components such as `Sparkline`.
- Do not open Modal from the payload. Provide a trigger the user can activate.
- Do not put SVG markup in Icon. Use an allowed name.
- Do not ask ForecastChart to compute a prediction. Bind host-provided series.

### How the host checks and repairs

`validatePayload` checks:

- A2UI version `1.0`
- catalog id, when present
- known component names
- unique UAX #31 ids with no hyphens
- resolvable child ids
- resolvable `@path` bindings

Each error has a `path` and a `message` a model can act on. Example: `Binding "/filters/region" cannot be resolved. Add that path to the data model or pass a literal value.`

A repair loop can send those errors back to the model. The current eval runner scores the first response only. It does not repair.

Never render an invalid payload. Never pass model text through `innerHTML`, `unsafeHTML`, or `eval`.

### Live mode and secrets

The demo keeps the model key on a local Node server:

- `CHIKMIK_DEMO_API_KEY` stays in the server environment.
- The browser calls `/api/live-status` and `/api/generate`.
- Without a key, live mode stays off and recorded pages still work.
- Built browser assets must not contain the key.

Eval keys are separate: `CHIKMIK_EVAL_API_KEY`. CI runs `npm run evals` and expects the skip message when the key is unset.

### Measuring whether a model can use the catalog

Golden prompts live in `evals/prompts/`. Each prompt declares:

- `must_include`: component names that must appear
- `must_bind`: data paths that must be bound
- `must_not_include`: component names that must not appear

A first response is valid when the validator accepts it. It passes when it is valid and meets those three checks. The report includes first-try validity and pass rate. See `docs/run-evals.md`.

## Runtime rules that keep generated UI safe

- Elements receive data through properties and never fetch.
- All data renders as text, including chart tooltips.
- Data components expose loading, empty, and error states.
- Events are typed `CustomEvent`s with `bubbles` and `composed`.
- Inputs are form-associated and keyboard operable.
- Charts read token values in code, redraw on theme change and resize, and offer a table view.
- The validator entry imports no browser code, so a server or model loop can check a payload before it reaches the page.

## Current boundaries

These items are designed for, but not finished in this repository:

- Production catalog id and Changesets publishing
- Domain catalogs such as sales or security on top of core
- Compatibility tests for a previous major catalog version
- MCP App wrapper around the renderer
- Application backends, auth, and real data queries

Until the catalog id changes, treat `https://example.com/catalogs/chikmik/v1` as a placeholder in prompts, payloads, and saved reports.

## Related documents

- Root `README.md`: setup, commands, package map
- `docs/use-catalog-in-an-app.md`: short host checklist
- `docs/contract-descriptions.md`: how to write use and avoid text
- `docs/add-a-component.md`: contract, element, adapter, tests
- `docs/run-evals.md`: live eval run and skip path
- `docs/accessibility.md`: WCAG checks and remaining gaps
- `docs/decisions/`: token tiers, adapter wrapping, catalog id, validator errors, theme switching
