# @chikmik/elements

A2UI-free Lit elements. Hosts set data through properties. The package does not import `@chikmik/catalog` or A2UI.

## Install

```bash
npm install @chikmik/tokens @chikmik/elements
```

From this monorepo:

```bash
npm install
npm run build -w @chikmik/tokens
npm run build -w @chikmik/elements
```

Import `@chikmik/tokens/css` and set `data-theme` on the page or surface.

## Exports

| Export | What it is |
| --- | --- |
| `@chikmik/elements` | All core custom elements and their event detail types |
| `@chikmik/elements/select` | Select only. Other elements use the same pattern, such as `@chikmik/elements/text-field` and `@chikmik/elements/button` |

Published elements: Select, TextField, DateRange, ForecastChart, Row, Column, Card, Text, Button, DataTable, KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart.

## Example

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
