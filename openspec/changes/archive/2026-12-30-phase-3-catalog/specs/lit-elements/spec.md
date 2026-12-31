# Spec Delta

## ADDED Requirements

### Requirement: Layout components for console pages
Row, Column, and Card SHALL arrange child content. They MUST work in narrow containers and MUST use semantic and component tokens only.

#### Scenario: Column stacks sales page sections
- **WHEN** a host places filters, chart, and table inside a Column
- **THEN** the sections stack in that order

### Requirement: Text and Button
Text SHALL render host-provided text content. Button SHALL be keyboard operable, labelled, and MUST emit a typed click event that bubbles and crosses shadow boundaries.

#### Scenario: Button click event
- **WHEN** a keyboard user activates Button
- **THEN** a click event is emitted

### Requirement: DataTable sorting and paging
DataTable SHALL show tabular data from properties, support sorting and paging, and handle `loading`, `empty`, and `error`. Cell values MUST render as text.

#### Scenario: Sort a column
- **WHEN** a user sorts a DataTable column
- **THEN** the visible rows follow that sort order

#### Scenario: Empty table
- **WHEN** DataTable receives an empty row set
- **THEN** it shows the empty state
