# Spec Delta

## ADDED Requirements

### Requirement: Contracts for remaining core components
KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart SHALL each have one contract with the same required fields as other published components. Types, docs, and catalog entries MUST be generated from those contracts.

#### Scenario: Modal contract exists
- **WHEN** a reader opens the Modal contract
- **THEN** name, tag, usage guidance, props, events, tokens, states, and examples are present

#### Scenario: Icon contract lists allowed names
- **WHEN** a model reads the Icon contract
- **THEN** the allowed icon names are listed and SVG markup is not an accepted input
