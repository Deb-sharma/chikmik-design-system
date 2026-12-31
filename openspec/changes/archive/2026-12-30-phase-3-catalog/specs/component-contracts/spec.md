# Spec Delta

## ADDED Requirements

### Requirement: Contracts for sales-page components
Row, Column, Card, Text, Button, and DataTable SHALL each have one contract with the same required fields as other published components. Types, docs, and catalog entries MUST be generated from those contracts.

#### Scenario: DataTable contract exists
- **WHEN** a reader opens the DataTable contract
- **THEN** name, tag, usage guidance, props, events, tokens, states, and examples are present
