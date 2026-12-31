# Tasks

## 1. Display

- [x] 1.1 Add KpiTile and Alert contracts and verify generated types, docs, and catalog entries exist for both
- [x] 1.2 Implement KpiTile with loading, empty, and error states and verify unit tests cover those states
- [x] 1.3 Implement Alert with status text as well as colour and verify unit tests cover every status
- [x] 1.4 Add stories, axe, keyboard, and visual snapshots for KpiTile and Alert and verify those tests pass in both themes
- [x] 1.5 Add adapters and adapter tests for KpiTile and Alert and verify the adapter tests pass
- [x] 1.6 Document KpiTile and Alert and verify the docs list their states and events

## 2. Input

- [x] 2.1 Add Checkbox and RadioGroup contracts and verify generated types, docs, and catalog entries exist for both
- [x] 2.2 Implement form-associated Checkbox and RadioGroup with labels and verify unit tests cover value changes and required fields
- [x] 2.3 Add RadioGroup arrow-key support and verify keyboard tests change the selected option
- [x] 2.4 Add stories, axe, and visual snapshots for Checkbox and RadioGroup and verify those tests pass in both themes
- [x] 2.5 Add adapters and adapter tests for Checkbox and RadioGroup and verify the adapter tests pass
- [x] 2.6 Document Checkbox and RadioGroup and verify the docs list form association and keyboard behaviour

## 3. Containers

- [x] 3.1 Add Tabs, Modal, and Form contracts and verify generated types, docs, and catalog entries exist for all three
- [x] 3.2 Implement Tabs with ARIA roles and arrow, Home, and End keys and verify keyboard tests move selection
- [x] 3.3 Implement Modal on native dialog with required title, focus trap, Escape, and return focus and verify those behaviours in tests
- [x] 3.4 Implement Form with labels, required fields, validation, error summary, and one submit event and verify submit and reset with every input, including slotted fields
- [x] 3.5 Test Form inside Modal and verify submit and close both work
- [x] 3.6 Add stories, axe, and visual snapshots for Tabs, Modal, and Form and verify those tests pass in both themes
- [x] 3.7 Add adapters so Modal cannot open without a user action and verify adapter tests cover Tabs binding, Modal, and Form submit
- [x] 3.8 Document Tabs, Modal, and Form and verify the docs describe focus, validation, and the user-action rule

## 4. Icons

- [x] 4.1 Add the Icon contract with a UAX #31 name enum and verify the generated docs list allowed names and reject SVG markup
- [x] 4.2 Vendor the Lucide subset and licence and verify the licence file is present
- [x] 4.3 Implement Icon with currentColor, size tokens, decorative hiding, and required labels for meaningful icons and verify unit tests cover those cases
- [x] 4.4 Add stories, axe, and visual snapshots for Icon and verify those tests pass in both themes
- [x] 4.5 Add the Icon adapter and adapter test and verify the adapter test passes
- [x] 4.6 Document Icon and verify the docs say models pick a name only

## 5. Charts

- [x] 5.1 Add BarChart and DonutChart contracts and verify generated types, docs, and catalog entries exist for both
- [x] 5.2 Implement BarChart and DonutChart with loading, empty, error, table view, and text-only tooltips and verify unit tests cover those states
- [x] 5.3 Redraw both charts on theme change and resize and verify tests cover both redraws
- [x] 5.4 Add stories, axe, and visual snapshots for BarChart and DonutChart and verify those tests pass in both themes
- [x] 5.5 Add adapters and adapter tests for BarChart and DonutChart and verify the adapter tests pass
- [x] 5.6 Document BarChart and DonutChart and verify the docs list chart states and the table view

## 6. Integration

- [x] 6.1 Regenerate catalog, types, and docs and verify no generated file is stale
- [x] 6.2 Run lint, typecheck, unit tests, and Storybook build and verify they all pass
- [x] 6.3 Confirm the core catalog contains the full planned component set and verify a catalog listing includes the ten new names
- [x] 6.4 Update accessibility docs and add decision records for Form collection, Modal user action, and Icon names and verify those files exist
