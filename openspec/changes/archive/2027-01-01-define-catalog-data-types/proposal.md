# Proposal

## Why

Chart and table contracts describe item shapes only in prose, and the generated catalog leaves array items unconstrained (`items: {}`). A host then rewrites whatever a model or caller returns, so a BarChart can receive `{ label, value }` and show a blank table with `undefined` values. Predefined data types belong in the design system so mock generators and later APIs share one contract.

## What Changes

- Add machine-readable item types on array props in component contracts. BarChart and ForecastChart points are `{ x: string, y: number }`. DonutChart slices are `{ label: string, value: number }`. DataTable columns are `{ key: string, label: string }`. DataTable rows are records whose values are `string`, `number`, or `boolean`. Select and RadioGroup options are `{ value: string, label: string }`. Tabs items are `{ id: string, label: string }`.
- Generate TypeScript types, Storybook docs, and catalog JSON Schema from those contract item types. Do not hand-edit generated files.
- Put the item types in the generated catalog so a model, validator, mock generator, and API can read the same shapes.
- Validate literal and bound array values against those item types. A BarChart bound to `{ label, value }` points MUST fail with an error a model can act on.
- Include the item types in `catalogPrompt()` so a host does not copy chart or table shapes into its own prompt.
- Keep `normalizePayload` from rewriting chart or table item fields. Repair stays limited to structure and known property aliases such as Button `text` to `label`.
- Widen the DataTable element row type to `Record<string, string | number | boolean>` so a page that mounts `chikmik-data-table` directly accepts the same values as the contract. Catalog validation still applies only to A2UI payloads.

**BREAKING**: Payloads that previously passed validation with unconstrained array items, such as BarChart `{ label, value }` points, will fail validation after this change.

Out of scope: publishing a new npm version, CyberWatch chat code, live API backends, changing element render behaviour, and matching DataTable row keys to column keys.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `component-contracts`: Array props declare predefined item fields or record items, and generated types follow those declarations.
- `a2ui-catalog`: Generated catalog entries include JSON Schema item types for those array props.
- `catalog-validation`: The validator checks literal and bound array items against the catalog item types.
- `catalog-host`: The catalog prompt includes generated item types, and repair does not rewrite chart or table item fields.
- `lit-elements`: DataTable row values accept string, number, or boolean and still render as text.

## Impact

- Contract schema, array-prop contracts, and the contract generator.
- Generated `types.ts`, Storybook docs, and `core.catalog.json`.
- Catalog validator and `catalogPrompt()`.
- DataTable element row type for direct page use.
- Hosts that currently rewrite `{ label, value }` onto BarChart `{ x, y }` can stop doing that after they depend on the new catalog.
- Later CyberWatch generate work depends on this catalog change.
