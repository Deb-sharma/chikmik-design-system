# @chikmik/catalog

Self-contained A2UI core catalog and adapters for Select, TextField, DateRange, ForecastChart, Row, Column, Card, Text, Button, DataTable, KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart. The catalog does not register the A2UI basic catalog. Modal opens only after a user activates the trigger. Icon accepts a name from the fixed list.

The production `catalogId` is `https://chikmik.com/catalogs/core/v1`. It lives only in `src/catalog-id.ts`.

## Install

```bash
npm install @chikmik/tokens @chikmik/elements @chikmik/catalog
```

From this monorepo:

```bash
npm install
npm run generate -w @chikmik/contracts
npm run build -w @chikmik/elements
npm run build -w @chikmik/catalog
```

## Exports

| Export | What it is |
| --- | --- |
| `@chikmik/catalog` | Core catalog, adapters, `renderCatalogComponent`, `renderCatalogTree`, and `mountSurface` |
| `@chikmik/catalog/catalog-id` | Production `CATALOG_ID` |
| `@chikmik/catalog/validator` | Node-safe payload validator |
| `@chikmik/catalog/host` | Node-safe `readSurface`, `catalogPrompt`, `normalizePayload`, and `validatePayload` |

## Example

```html
<script type="module">
  import { renderCatalogComponent } from "@chikmik/catalog";

  document.body.append(
    renderCatalogComponent({
      id: "region",
      component: "Select",
      label: "Region",
      value: "emea",
      options: [
        { value: "emea", label: "EMEA" },
        { value: "amer", label: "AMER" },
      ],
    }),
  );
</script>
```

Component instance ids must not contain hyphens.

## Validator

```js
import { validatePayload } from "@chikmik/catalog/validator";

const result = validatePayload({
  components: [
    { id: "root", component: "Column", children: ["title"] },
    { id: "title", component: "Text", text: "Sales" },
  ],
  dataModel: {},
});

console.log(result);
```

The validator checks schema, known components, unique ids, and resolvable `@path` bindings. Each error names the payload location and the problem.

## Host helpers

Use `@chikmik/catalog/host` from Node or a browser host. It imports no browser code.

```js
import { catalogPrompt, normalizePayload, readSurface, validatePayload } from "@chikmik/catalog/host";

const prompt = catalogPrompt();
const surface = readSurface({
  components: [
    { id: "root", component: "Column", children: ["title"] },
    { id: "title", component: "Text", text: "Sales" },
  ],
  dataModel: {},
});
const repaired = normalizePayload({
  components: [{ id: "save", component: "Button", text: "Save" }],
  dataModel: {},
});

console.log(prompt.includes("Button"), surface.components.length, validatePayload(repaired));
```

## Mount a surface

`mountSurface` loads tokens and elements, sets `data-theme` when asked, validates the payload, and replaces the host tree.

```html
<div id="surface"></div>
<script type="module">
  import { mountSurface } from "@chikmik/catalog";

  const result = mountSurface(
    document.querySelector("#surface"),
    {
      components: [
        { id: "root", component: "Column", children: ["title"] },
        { id: "title", component: "Text", text: "Sales" },
      ],
      dataModel: {},
    },
    { theme: "light" },
  );

  console.log(result);
</script>
```
