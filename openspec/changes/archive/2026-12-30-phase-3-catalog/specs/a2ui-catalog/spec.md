# Spec Delta

## ADDED Requirements

### Requirement: Catalog entries for sales-page components
The core catalog SHALL include generated entries and adapters for Row, Column, Card, Text, Button, and DataTable. Child references MUST use catalog child types so validators can check the tree.

#### Scenario: Sales page catalog components exist
- **WHEN** the phase 3 core catalog is generated
- **THEN** Row, Column, Card, Text, Button, and DataTable entries are present

#### Scenario: Column children resolve
- **WHEN** a Column lists child component ids
- **THEN** the adapter renders those child elements in order
