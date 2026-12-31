# catalog-validation Specification

## Purpose

Validates A2UI payloads against the Chikmik core catalog and returns errors a model or host can act on without loading browser code.

## Requirements

### Requirement: Validator checks catalog payloads
The validator SHALL check schema, known components, unique component ids, and resolvable bindings. Unknown components, duplicate ids, and unresolved bindings MUST fail validation.

#### Scenario: Unknown component fails
- **WHEN** a payload names a component that is not in the core catalog
- **THEN** validation fails and the error names the unknown component

#### Scenario: Duplicate ids fail
- **WHEN** two components in one surface share the same id
- **THEN** validation fails and the error names the duplicate id

#### Scenario: Unresolvable binding fails
- **WHEN** a component binds to a data path that cannot be resolved
- **THEN** validation fails and the error names the binding path

### Requirement: Actionable validator errors
Validator errors SHALL be readable enough for an LLM to correct the payload. Each error MUST identify the problem and the location in the payload.

#### Scenario: Error names location and fix hint
- **WHEN** validation fails
- **THEN** the error includes the payload location and a short description of what is wrong

### Requirement: Browser-free validator entry
The validator SHALL be available from a dedicated entry point that imports no browser code.

#### Scenario: Validator runs in Node
- **WHEN** a Node process imports the validator entry and validates a payload
- **THEN** validation completes without loading browser-only modules
