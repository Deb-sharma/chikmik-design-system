# Spec Delta

## Purpose

Provides A2UI-free Lit components that any host can use directly through properties, starting with Select, DateRange, and ForecastChart.

## ADDED Requirements

### Requirement: Direct host use
Hosts SHALL be able to use published elements without A2UI or an LLM. Elements MUST receive data through properties and MUST NOT fetch.

#### Scenario: Host sets Select options through properties
- **WHEN** a host sets Select options and value as properties
- **THEN** the control renders those options and the selected value

### Requirement: Token-only styling
Elements SHALL style themselves with semantic and component tokens only. Hard-coded colours, spacing, and fonts MUST NOT appear in component styles.

#### Scenario: Theme change restyles an element
- **WHEN** a host switches a surface from light to dark
- **THEN** the element updates using the dark theme tokens

### Requirement: Select behaviour
Select SHALL be form-associated, keyboard operable, and labelled. Changing the value MUST emit a typed event that bubbles and crosses shadow boundaries.

#### Scenario: Keyboard changes Select value
- **WHEN** a keyboard user opens Select and chooses another option
- **THEN** the value updates and a change event is emitted

### Requirement: DateRange behaviour
DateRange SHALL let a user set a start and end date with the keyboard and pointer. The value MUST be available as properties a host can read and set.

#### Scenario: Host sets a date range
- **WHEN** a host sets start and end dates on DateRange
- **THEN** the control shows that range

### Requirement: ForecastChart data states
ForecastChart SHALL render actuals, prediction, and lower and upper bands. It MUST handle `loading`, `empty`, `error`, and `insufficient-history`. It MUST offer a table view of the same data. Chart text, including tooltips, MUST be rendered as text.

#### Scenario: Insufficient history state
- **WHEN** ForecastChart receives data marked as insufficient history
- **THEN** it shows the insufficient-history state and does not draw a prediction band

#### Scenario: Table view
- **WHEN** a user switches ForecastChart to table view
- **THEN** the same series values are available as a text table

### Requirement: Accessibility checks for slice components
Select, DateRange, and ForecastChart SHALL meet WCAG 2.2 AA for the behaviours in this change. Automated axe checks MUST run for each component. Criteria not covered by automated tests MUST be listed in accessibility docs.

#### Scenario: Axe check on Select
- **WHEN** the Select accessibility test runs
- **THEN** axe reports no WCAG 2.2 AA violations for the default labelled state
