# lit-elements Specification

## Purpose

Provides A2UI-free Lit components that any host can use directly through properties, starting with Select, DateRange, and ForecastChart.

## Requirements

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

### Requirement: TextField behaviour
TextField SHALL be form-associated, keyboard operable, and labelled. Changing the value MUST emit a typed event that bubbles and crosses shadow boundaries.

#### Scenario: Keyboard changes TextField value
- **WHEN** a keyboard user types in TextField
- **THEN** the value updates and a change event is emitted

### Requirement: DataTable row primitive values
DataTable SHALL accept row values that are string, number, or boolean. Cell values MUST render as text.

#### Scenario: Boolean cell renders as text
- **WHEN** a DataTable row contains a boolean value
- **THEN** the matching cell shows that value as text
