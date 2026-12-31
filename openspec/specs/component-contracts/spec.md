# component-contracts Specification

## Purpose

Defines the machine-readable contract for each Chikmik component so hosts, docs, and AI catalogs can share one source of truth.

## Requirements

### Requirement: One contract per component
Each published component SHALL have exactly one contract. The contract MUST include name, tag, when to use, when not to use, props, events, tokens, states, and examples.

#### Scenario: Contract lists required fields
- **WHEN** a reader opens the contract for a published component
- **THEN** name, tag, usage guidance, props, events, tokens, states, and examples are present

### Requirement: Generated outputs from contracts
Types, Storybook docs, and catalog entries SHALL be generated from the contract. Generated files MUST NOT be edited by hand. CI MUST fail if generated output is stale.

#### Scenario: Stale generated docs fail CI
- **WHEN** a contract changes and generated docs are not regenerated
- **THEN** CI fails

#### Scenario: Catalog entry matches the contract
- **WHEN** a catalog entry is generated for a component
- **THEN** its name, props, and description match that component contract

### Requirement: LLM-oriented descriptions
Each contract description SHALL say when to use the component and when not to use it, in language a model can apply when composing a screen.

#### Scenario: Description includes both use and avoid cases
- **WHEN** a model reads a component contract
- **THEN** the description states at least one use case and at least one case where the component must not be used

### Requirement: Contracts for sales-page components
Row, Column, Card, Text, Button, and DataTable SHALL each have one contract with the same required fields as other published components. Types, docs, and catalog entries MUST be generated from those contracts.

#### Scenario: DataTable contract exists
- **WHEN** a reader opens the DataTable contract
- **THEN** name, tag, usage guidance, props, events, tokens, states, and examples are present

### Requirement: Contracts for remaining core components
KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart SHALL each have one contract with the same required fields as other published components. Types, docs, and catalog entries MUST be generated from those contracts.

#### Scenario: Modal contract exists
- **WHEN** a reader opens the Modal contract
- **THEN** name, tag, usage guidance, props, events, tokens, states, and examples are present

#### Scenario: Icon contract lists allowed names
- **WHEN** a model reads the Icon contract
- **THEN** the allowed icon names are listed and SVG markup is not an accepted input
