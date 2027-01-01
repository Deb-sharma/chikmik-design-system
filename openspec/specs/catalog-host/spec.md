# catalog-host Specification

## Purpose

Gives a host a small public API to read a catalog surface, build a model prompt, repair common model mistakes, and mount one tree without copying catalog glue.

## Requirements

### Requirement: Read a catalog surface
The host API SHALL accept a flat `{ components, dataModel }` payload or A2UI 1.0 messages and return the component list and data model. An unreadable payload MUST return an empty component list and an empty data model.

#### Scenario: Flat payload
- **WHEN** a host reads `{ components, dataModel }`
- **THEN** the result contains that component list and data model

#### Scenario: A2UI messages
- **WHEN** a host reads a list of A2UI messages with `createSurface` and `updateComponents`
- **THEN** the result contains the surface data model and the updated components

### Requirement: Catalog prompt for models
The host API SHALL return prompt text built from the generated core catalog. The text MUST name the catalog id, list each catalog component, and include that component's required properties and use guidance. The prompt MUST include the generated item type for each array prop that declares one. The prompt MUST NOT be a hand-copied component list.

#### Scenario: Prompt includes Button guidance
- **WHEN** a host asks for the catalog prompt
- **THEN** the text includes `Button`, its required `label` property, and the catalog Button use guidance

#### Scenario: Prompt includes BarChart point type
- **WHEN** a host asks for the catalog prompt
- **THEN** the text includes BarChart `values` items with `x` and `y`

### Requirement: Repair common model payload mistakes
The host API SHALL repair a model payload into a catalog-shaped `{ components, dataModel }` object. Repair MUST flatten nested component maps, replace hyphenated ids, map a known alias such as Button `text` onto `label`, drop properties the catalog does not allow, and fill a missing required `label`, `title`, `text`, or `message` from the component id. Repair MUST NOT rewrite chart or table item fields into a different shape. Repair MUST NOT mark an invalid payload as valid.

#### Scenario: Button text becomes label
- **WHEN** a model payload has a Button with `text` and no `label`
- **THEN** the repaired Button has `label` set from that text and no `text` property

#### Scenario: Nested map becomes a flat list
- **WHEN** a model payload uses a component map with nested child objects
- **THEN** the repaired payload is a flat component list whose children are id strings

#### Scenario: BarChart label-value points stay unchanged
- **WHEN** a model payload binds BarChart `values` to `{ label, value }` points
- **THEN** repair leaves those points unchanged and validation still fails

### Requirement: Mount one surface in the browser
The browser catalog API SHALL mount one catalog tree into a host element. Mounting MUST load Chikmik tokens and elements, set `data-theme` to `light` or `dark` when the host asks, replace any previous tree in that host, and render from the payload data model. An invalid payload MUST NOT be rendered as a tree.

#### Scenario: Mount replaces the previous tree
- **WHEN** a host mounts a second valid payload into the same host element
- **THEN** the host shows only the new tree

#### Scenario: Invalid payload is not mounted
- **WHEN** a host mounts a payload that fails catalog validation
- **THEN** the host does not render that payload as a catalog tree

### Requirement: Node-safe host entry
Prompt, read, and repair helpers SHALL be available from a dedicated entry that imports no browser code. The validator entry MUST stay free of browser code.

#### Scenario: Node imports host helpers
- **WHEN** a Node process imports the host entry and builds a catalog prompt
- **THEN** the prompt is returned without loading browser-only modules
