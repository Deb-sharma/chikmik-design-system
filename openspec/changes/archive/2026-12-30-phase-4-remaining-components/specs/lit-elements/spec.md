# Spec Delta

## ADDED Requirements

### Requirement: KpiTile and Alert
KpiTile SHALL show a labelled metric from properties and MUST handle `loading`, `empty`, and `error`. Alert SHALL show a status message as text and MUST expose status through tokens and accessible text, not colour alone.

#### Scenario: KpiTile empty state
- **WHEN** KpiTile receives no metric value
- **THEN** it shows the empty state

#### Scenario: Alert status is not colour alone
- **WHEN** Alert renders a danger status
- **THEN** the status is available as text as well as colour

### Requirement: Checkbox and RadioGroup
Checkbox and RadioGroup SHALL be form-associated, labelled, and keyboard operable. RadioGroup MUST have a group label and MUST support arrow keys. Value changes MUST emit typed events that bubble and cross shadow boundaries.

#### Scenario: RadioGroup arrow keys
- **WHEN** a keyboard user presses arrow keys in RadioGroup
- **THEN** the selected option changes

### Requirement: Tabs
Tabs SHALL show several panels with the ARIA tabs pattern. Arrow, Home, and End keys MUST move selection. The selected tab MUST be settable from data.

#### Scenario: Keyboard selects a tab
- **WHEN** a keyboard user presses the right arrow on Tabs
- **THEN** the next tab and its panel become selected

### Requirement: Modal
Modal SHALL require a title, trap focus, close on Escape, and return focus to the opener. A model MUST NOT open a modal without a user action.

#### Scenario: Escape closes Modal
- **WHEN** Modal is open and the user presses Escape
- **THEN** Modal closes and focus returns to the opener

### Requirement: Form
Form SHALL provide labels, required fields, validation messages, and an error summary. Submit MUST emit one typed event with all values. Submit and reset MUST work with every input, including slotted fields. Form MUST work inside Modal.

#### Scenario: Submit collects all values
- **WHEN** a user submits a valid Form that contains slotted inputs
- **THEN** one submit event includes every field value

#### Scenario: Invalid submit shows error summary
- **WHEN** a user submits a Form with missing required fields
- **THEN** an error summary lists the validation messages

### Requirement: Icon
Icon SHALL render a named icon from a fixed list. Models MUST pick an icon by name and MUST NOT supply SVG markup. Decorative icons MUST be hidden from screen readers. Meaningful icons MUST require a label.

#### Scenario: Unknown icon name
- **WHEN** a host sets an icon name that is not in the fixed list
- **THEN** Icon does not render arbitrary markup

### Requirement: BarChart and DonutChart
BarChart and DonutChart SHALL render series from properties, handle `loading`, `empty`, and `error`, offer a table view, and render tooltip text as text. They MUST redraw on theme change and resize.

#### Scenario: DonutChart table view
- **WHEN** a user switches DonutChart to table view
- **THEN** the same values are available as a text table
