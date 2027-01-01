# Tasks

## 1. Contract item types

- [x] 1.1 Add optional array `fields` and `item: "record"` to the contract schema, then verify a contract test accepts BarChart `values` fields and rejects `fields` on a string prop
- [x] 1.2 Declare item types on BarChart, ForecastChart, DonutChart, DataTable, Select, RadioGroup, and Tabs array props, then verify each contract still parses, BarChart `values` lists string `x` and number `y`, and DataTable `rows` accepts string, number, or boolean
- [x] 1.3 Generate TypeScript types, Storybook docs, and catalog JSON from those declarations, then verify `BarChartProps.values` is `Array<{ x: string; y: number }>`, catalog BarChart `values` items require `x` and `y`, and DataTable `rows` are records of string, number, or boolean
- [x] 1.4 Widen `DataTableRow` to `Record<string, string | number | boolean>`, then verify a boolean cell renders as text

## 2. Catalog prompt, validation, and repair

- [x] 2.1 Print generated item types in `catalogPrompt()`, then verify the prompt includes BarChart `values` items with `x` and `y`
- [x] 2.2 Validate literal and bound array items against the catalog item types, then verify `{ label, value }` BarChart points fail, `{ x, y }` points pass, and DataTable rows with string, number, or boolean values pass
- [x] 2.3 Leave chart and table item fields unchanged in `normalizePayload`, then verify a BarChart bound to `{ label, value }` stays unchanged and still fails validation
- [x] 2.4 Keep the validator and host entries free of browser imports, then verify both Node import checks still pass

## 3. Integration

- [x] 3.1 Run contract generate check, catalog unit tests, lint, and typecheck, then verify those commands succeed

## Workflow follow-up

- Apply this change only after the plan is reviewed.
- Publish a new catalog version in a later release change.
- CyberWatch adopts the typed catalog in `generate-typed-a2ui-data`.
- Archive this change after review.
