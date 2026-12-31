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
| `@chikmik/elements` | Select, DateRange, ForecastChart, Row, Column, Card, Text, Button, DataTable, KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart |

## Example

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
