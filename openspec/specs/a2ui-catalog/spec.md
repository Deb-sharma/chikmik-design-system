# a2ui-catalog Specification

## Purpose

Exposes a self-contained core A2UI catalog and adapters so models can compose Select, DateRange, and ForecastChart without mixing in the A2UI basic catalog.

## Requirements

### Requirement: Self-contained core catalog
The core catalog SHALL list only Chikmik components. It MUST NOT include A2UI basic catalog components. The catalog id SHALL come from `packages/catalog/src/catalog-id.ts` only. The production id is `https://chikmik.com/catalogs/core/v1`.

#### Scenario: Catalog omits basic catalog components
- **WHEN** a reader loads the generated core catalog
- **THEN** it contains Chikmik component names and does not register the A2UI basic catalog

### Requirement: Catalog names and ids
Catalog component type names SHALL follow UAX #31 and MUST NOT contain hyphens. Component instance ids in A2UI payloads MUST NOT contain hyphens. HTML tags MAY contain hyphens.

#### Scenario: ForecastChart catalog name
- **WHEN** the ForecastChart catalog entry is generated
- **THEN** the component type name is `ForecastChart`

### Requirement: Adapters connect catalog to elements
Adapters SHALL map catalog properties and data bindings onto element properties and MUST forward element events back to the host. Elements MUST remain usable without those adapters.

#### Scenario: Adapter renders Select from catalog JSON
- **WHEN** a host renders a Select catalog component through the adapter
- **THEN** the Chikmik Select element appears with the bound label and value

#### Scenario: Element still works without adapter
- **WHEN** a host mounts the Select element directly
- **THEN** the control works without loading the catalog package

### Requirement: Slice catalog entries
The core catalog SHALL include generated entries for Select, DateRange, and ForecastChart. Each entry MUST include a description a model can use.

#### Scenario: Three slice entries exist
- **WHEN** the phase 2 catalog is generated
- **THEN** Select, DateRange, and ForecastChart entries are present

### Requirement: Catalog entries for sales-page components
The core catalog SHALL include generated entries and adapters for Row, Column, Card, Text, Button, and DataTable. Child references MUST use catalog child types so validators can check the tree.

#### Scenario: Sales page catalog components exist
- **WHEN** the phase 3 core catalog is generated
- **THEN** Row, Column, Card, Text, Button, and DataTable entries are present

#### Scenario: Column children resolve
- **WHEN** a Column lists child component ids
- **THEN** the adapter renders those child elements in order

### Requirement: Catalog entries for remaining core components
The core catalog SHALL include generated entries and adapters for KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart. Child references MUST use catalog child types so validators can check the tree.

### Requirement: TextField catalog entry
The core catalog SHALL include a generated TextField entry and adapter.

#### Scenario: TextField catalog component exists
- **WHEN** the core catalog is generated
- **THEN** a TextField entry is present

#### Scenario: Remaining catalog components exist
- **WHEN** the phase 4 core catalog is generated
- **THEN** entries for the ten remaining components are present

#### Scenario: Modal cannot open without user action
- **WHEN** a model payload tries to open Modal with no user action
- **THEN** the catalog adapter does not open the dialog

#### Scenario: Tabs children resolve
- **WHEN** Tabs lists panel component ids
- **THEN** the adapter renders those panels and the selected tab can follow bound data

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
