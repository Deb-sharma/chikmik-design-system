# Spec Delta

## Purpose

Provides an offline demo host that renders recorded A2UI and fictional mock data the way a console would use the published packages.

## ADDED Requirements

### Requirement: Sales page from recorded A2UI
The demo SHALL include a sales console page with filters, 6 months of sales plus prediction, and a table. The page MUST render from recorded A2UI and mock data. Forecast values MUST be mock data, not computed.

#### Scenario: Sales page renders recorded layout
- **WHEN** a user opens the sales demo page with the default recording
- **THEN** filters, the forecast chart, and the table appear with mock sales data

### Requirement: Offline demo states
The sales page SHALL show loading, empty, error, and invalid-output cases without a key or backend.

#### Scenario: Invalid recorded output
- **WHEN** the sales page loads the invalid-output recording
- **THEN** the page shows the validation failure and does not pretend the layout is valid

### Requirement: Public package use
The demo SHALL install only public package exports.

#### Scenario: Demo imports published packages
- **WHEN** the demo app is built
- **THEN** it depends on published Chikmik package exports rather than private source paths
