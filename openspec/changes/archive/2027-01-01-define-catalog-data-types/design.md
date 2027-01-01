# Design

## Context

See `proposal.md` for motivation. Requirements live in `specs/`.

Current state:
- Contracts describe array items only in prop text, such as “Points as { x, y }.”
- `packages/contracts/scripts/generate.mjs` emits `z.array(z.unknown())`, so catalog JSON has `"items": {}`.
- Generated TypeScript uses `unknown[]` for every array prop.
- The validator checks required properties, unknown properties, and resolvable bindings. It does not check array item fields.
- `catalogPrompt()` lists property names, not item types.
- Elements already expect typed data: BarChart `BarPoint = { x: string; y: number }`, DonutChart slices `{ label, value }`.
- DataTable currently types rows as `Record<string, string | number>`. Cells already render with `String(...)`.

Constraints: catalogs stay self-contained, generated files stay generated, the validator entry stays free of browser code, and host repair stays small. Direct hosts can mount elements without A2UI; those pages do not run catalog validation.

## Goals / Non-Goals

**Goals:**
- One contract declaration for each structured array item type.
- Generated catalog, types, prompt, and validator all read that declaration.
- Mock generators and later APIs can share the same shapes.
- DataTable row values accept `string`, `number`, or `boolean` on the contract, catalog, and element.

**Non-Goals:**
- Publishing npm packages in this change.
- Changing Lit element render code.
- Adding a mock-data generator inside Chikmik.
- Checking that DataTable row keys match column keys.

## Decisions

### Declare item types on the contract prop

Add optional `fields` on an array prop: `{ name, type, required }[]` with field types `string`, `number`, or `boolean`. Add optional `item: "record"` for DataTable rows. Record values MUST be `string`, `number`, or `boolean`. A prop MUST NOT set both `fields` and `item`.

Putting item types only in descriptions was rejected because generators cannot enforce prose. A separate global type registry was rejected because each component contract is already the source of truth. Authoring types only on the element was rejected because models and the Node validator never read element TypeScript. Authoring types only in catalog JSON was rejected because generated files stay generated.

Item types for this change:

| Component | Prop | Item type |
|---|---|---|
| BarChart | values | `{ x: string, y: number }` |
| ForecastChart | actuals, prediction, lower, upper | `{ x: string, y: number }` |
| DonutChart | slices | `{ label: string, value: number }` |
| DataTable | columns | `{ key: string, label: string }` |
| DataTable | rows | record of string, number, or boolean |
| Select, RadioGroup | options | `{ value: string, label: string }` |
| Tabs | tabs | `{ id: string, label: string }` |

### Generate schema and types from those fields

Update `zodForProp` so an array with `fields` becomes `z.array(z.object({...}).strict())`. A record item becomes `z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))`. Update `tsType` the same way. Run `npm run generate`. Do not hand-edit generated catalog or types.

Leaving `items: {}` and documenting shapes in the prompt was rejected because validation would still accept the wrong shape.

### Validate resolved array values

After the validator resolves a binding, if the catalog property has a typed array schema, check each item. Errors name the component path, the item index, and the missing or wrong field so a model can regenerate the data.

Checking only literal arrays was rejected because hosts bind chart data through `{ "@path": "/..." }`.

### Put item types in the catalog prompt

Extend `catalogPrompt()` to print each typed array as `values items: x string, y number` from the generated catalog. Hosts then stop copying chart shapes into their own prompts.

### Do not rewrite item fields in repair

`normalizePayload` keeps structure and property-alias repair, including DataTable column `id` to `key`. It MUST NOT map `{ label, value }` onto `{ x, y }`. Wrong item shapes stay invalid so the caller regenerates or the API returns the declared type.

### Keep direct element use on matching TypeScript types

A page that mounts `chikmik-bar-chart` or `chikmik-data-table` by hand still sets properties. Catalog validation does not run on that path. Element types MUST match the contract item types. Widen `DataTableRow` to `Record<string, string | number | boolean>`. Do not add runtime item checks inside elements in this change.

## Risks / Trade-offs

- [Existing payloads with unconstrained arrays start failing] → Treat this as breaking. Hosts regenerate or supply typed data. Document the item types in the catalog prompt.
- [DataTable rows have open keys] → Validate that each row is a record of string, number, or boolean. Column-key matching stays a later check.
- [Number fields reject numeric strings] → Catalog types use numbers. A model or API must send numbers, not `"$45,200"`. DataTable rows may still hold numeric strings because row values allow strings.
- [Direct pages skip catalog validation] → Keep element TypeScript types aligned with the contract. Hosts that want the same strictness can still call the catalog validator.

## Migration Plan

1. Land contract fields, generate catalog and types, widen the DataTable row type, and update validator and prompt.
2. Publish a new catalog version in a later release change.
3. Hosts such as CyberWatch then generate mock data to those types and drop item-shape rewrites.

Rollback is to keep hosts on the current catalog version. No data migration.
