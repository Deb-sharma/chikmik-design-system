# Spec Delta

## MODIFIED Requirements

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
