# Spec Delta

## ADDED Requirements

### Requirement: Array props declare item types
Each array prop that holds structured data SHALL declare a predefined item type on the contract. The item type MUST list required field names and field types, or MUST declare record items whose values are string, number, or boolean. Types, docs, and catalog entries MUST be generated from that declaration.

#### Scenario: BarChart values declare points
- **WHEN** a reader opens the BarChart contract
- **THEN** the `values` prop declares items with string `x` and number `y`

#### Scenario: DataTable rows declare records
- **WHEN** a reader opens the DataTable contract
- **THEN** the `columns` prop declares items with string `key` and `label`, and the `rows` prop declares record items whose values are string, number, or boolean

#### Scenario: Generated types use the item fields
- **WHEN** types are generated from the BarChart contract
- **THEN** `BarChartProps.values` is an array of `{ x: string; y: number }`

#### Scenario: Generated DataTable rows accept primitives
- **WHEN** types are generated from the DataTable contract
- **THEN** `DataTableProps.rows` is an array of records whose values are string, number, or boolean
