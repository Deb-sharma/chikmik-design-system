# Spec Delta

## ADDED Requirements

### Requirement: Catalog entries for remaining core components
The core catalog SHALL include generated entries and adapters for KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart. Child references MUST use catalog child types so validators can check the tree.

#### Scenario: Remaining catalog components exist
- **WHEN** the phase 4 core catalog is generated
- **THEN** entries for the ten remaining components are present

#### Scenario: Modal cannot open without user action
- **WHEN** a model payload tries to open Modal with no user action
- **THEN** the catalog adapter does not open the dialog

#### Scenario: Tabs children resolve
- **WHEN** Tabs lists panel component ids
- **THEN** the adapter renders those panels and the selected tab can follow bound data
