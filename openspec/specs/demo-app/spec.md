# demo-app Specification

## Purpose

Provides an offline demo host that renders recorded A2UI and fictional mock data the way a console would use the published packages.

## Requirements

### Requirement: Sales page from recorded A2UI
The demo SHALL include a sales console page with filters, 6 months of sales plus prediction, and a table. The page MUST render from recorded A2UI and mock data. Forecast values MUST be mock data, not computed.

#### Scenario: Sales page renders recorded layout
- **WHEN** a user opens the sales demo page with the default recording
- **THEN** filters, the forecast chart, and the table appear with mock sales data

### Requirement: Offline demo states
Generated demo pages SHALL show loading, empty, error, and invalid-output cases without a key or backend. The default path MUST stay offline.

#### Scenario: Invalid recorded output
- **WHEN** the sales page loads the invalid-output recording
- **THEN** the page shows the validation failure and does not pretend the layout is valid

#### Scenario: Other generated pages expose recorded states
- **WHEN** a user opens the security or chat page and selects a recorded error or invalid-output case
- **THEN** that page shows the matching state without a key or backend

### Requirement: Public package use
The demo SHALL install only public package exports.

#### Scenario: Demo imports published packages
- **WHEN** the demo app is built
- **THEN** it depends on published Chikmik package exports rather than private source paths

### Requirement: Security console page
The demo SHALL include a security console page with alerts, a severity filter, and a confirm dialog. The page MUST render from recorded A2UI and fictional mock data.

#### Scenario: Security page renders alerts and filter
- **WHEN** a user opens the security demo page with the default recording
- **THEN** alerts and the severity filter appear with mock security data

#### Scenario: Confirm dialog needs a user action
- **WHEN** a user activates the confirm control on the security page
- **THEN** the confirm dialog opens

### Requirement: Chat page with generated screens
The demo SHALL include a chat page that shows generated screens inside messages. Those screens MUST work in narrow containers. Several independent surfaces MUST be able to appear on the same page.

#### Scenario: Chat message contains a generated screen
- **WHEN** a user opens the chat demo page
- **THEN** at least one message contains a generated catalog screen

#### Scenario: Two chat surfaces stay independent
- **WHEN** two generated screens appear in different chat messages
- **THEN** interacting with one surface does not change the other surface's data

### Requirement: Saved report page
The demo SHALL include a saved report page that holds the layout, a data snapshot, the time, and the catalog version. The page MUST render read-only and MUST print cleanly.

#### Scenario: Saved report is read-only
- **WHEN** a user opens the saved report page
- **THEN** the layout and snapshot appear and the report controls do not edit the snapshot

#### Scenario: Saved report shows catalog version and time
- **WHEN** a user opens the saved report page
- **THEN** the catalog version and saved time are visible as text

### Requirement: Component gallery
The demo SHALL include a component gallery with a theme switch. The gallery MUST show the published core components using public package exports.

#### Scenario: Theme switch restyles the gallery
- **WHEN** a user switches the gallery from light to dark
- **THEN** the gallery uses the dark theme tokens

### Requirement: Inspector beside generated screens
Each generated screen SHALL have an inspector that shows the A2UI JSON, data model, events, and validator result. Inspector text MUST be rendered as text.

#### Scenario: Inspector shows payload and validator result
- **WHEN** a generated screen is visible
- **THEN** the inspector shows that screen's A2UI JSON, data model, and validator result

#### Scenario: Inspector records an event
- **WHEN** a user changes a control on a generated screen
- **THEN** the inspector lists the resulting event

### Requirement: Optional live mode
The demo SHALL offer optional live mode through a local server that calls the model. The API key MUST come from an environment variable and MUST never reach the browser. Live mode MUST stay unavailable when no key is set.

#### Scenario: Missing key keeps live mode off
- **WHEN** the demo starts with no live-mode key
- **THEN** recorded offline pages still work and live mode is not offered as an active path

#### Scenario: Browser bundle has no key
- **WHEN** live mode is enabled
- **THEN** the browser assets and page scripts do not contain the API key

### Requirement: Playwright coverage for each page
Playwright SHALL cover the sales, security, chat, saved report, and gallery pages, including the inspector on a generated screen.

#### Scenario: Each demo page has a Playwright check
- **WHEN** the demo Playwright suite runs
- **THEN** each demo page has at least one passing check

### Requirement: Demo uses public host helpers
The demo SHALL read and mount generated screens through the public catalog host helpers. It MUST NOT keep a private payload reader or a private mount path for those screens.

#### Scenario: Sales page mounts through the public helper
- **WHEN** a user opens the sales demo page with the default recording
- **THEN** the page reads and mounts that recording through the public host helpers and still shows the sales layout
