# Spec Delta

## ADDED Requirements

### Requirement: DataTable row primitive values
DataTable SHALL accept row values that are string, number, or boolean. Cell values MUST render as text.

#### Scenario: Boolean cell renders as text
- **WHEN** a DataTable row contains a boolean value
- **THEN** the matching cell shows that value as text
