# Spec Delta

## ADDED Requirements

### Requirement: Catalog array item types
The generated core catalog SHALL include JSON Schema item types for every array prop that declares a contract item type. Those item schemas MUST name the required fields and field types. Array items MUST NOT stay unconstrained when the contract declares an item type.

#### Scenario: BarChart catalog values are typed
- **WHEN** the core catalog is generated
- **THEN** BarChart `values` items require string `x` and number `y`

#### Scenario: DonutChart catalog slices are typed
- **WHEN** the core catalog is generated
- **THEN** DonutChart `slices` items require string `label` and number `value`

#### Scenario: DataTable catalog rows accept primitives
- **WHEN** the core catalog is generated
- **THEN** DataTable `rows` items are records whose values are string, number, or boolean
