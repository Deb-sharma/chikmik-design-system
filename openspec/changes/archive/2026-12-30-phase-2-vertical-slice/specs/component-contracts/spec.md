# Spec Delta

## Purpose

Defines the machine-readable contract for each Chikmik component so hosts, docs, and AI catalogs can share one source of truth.

## ADDED Requirements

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
