# design-tokens Specification

## Purpose

Provides shared visual tokens for any console or UI that adopts Chikmik, including light and dark themes that hosts can restyle without forking components.

## Requirements

### Requirement: Three token tiers
The token set SHALL define primitive, semantic, and component tiers. Semantic tokens SHALL reference primitive tokens. Component tokens SHALL reference semantic tokens. Published component styles MUST consume only semantic and component tokens.

#### Scenario: Semantic token aliases a primitive
- **WHEN** a semantic color token is resolved
- **THEN** its value comes from a primitive token rather than a duplicated raw color

#### Scenario: Component token aliases a semantic token
- **WHEN** a component token is resolved
- **THEN** its value comes from a semantic token

### Requirement: Light and dark themes
The token set SHALL provide light and dark themes for every semantic color. A host MUST be able to select either theme for a page or for an independent surface on that page.

#### Scenario: Dark theme changes semantic colors
- **WHEN** a host switches a surface from light to dark
- **THEN** semantic background, text, border, status, severity, and chart-series colors resolve to the dark theme values

#### Scenario: Independent surfaces keep separate themes
- **WHEN** two surfaces on one page request different themes
- **THEN** each surface resolves tokens from its own theme

### Requirement: Neutral console defaults
Until a brand exists, default tokens SHALL use a neutral console palette, a system font stack, and a spacing scale based on 4px steps. Status, severity, and chart-series colors SHALL be included.

#### Scenario: Default type and spacing
- **WHEN** a host uses the default tokens with no overrides
- **THEN** body text uses the system font stack and spacing tokens are multiples of 4px

#### Scenario: Status severity and series colors exist
- **WHEN** a host reads the default semantic tokens
- **THEN** status, severity, and chart-series color tokens are present in both themes

### Requirement: Semantic overrides
A host SHALL be able to override semantic tokens without changing component source. Primitive tokens MUST remain the default source for un-overridden semantic tokens.

#### Scenario: Host overrides a semantic color
- **WHEN** a host sets a different value for a semantic background token
- **THEN** surfaces using that token render the host value and component source stays unchanged

### Requirement: WCAG 2.2 AA contrast
Default text and control colors SHALL meet WCAG 2.2 AA contrast against the surfaces they sit on, in both light and dark themes.

#### Scenario: Body text contrast in light theme
- **WHEN** default body text is drawn on the default light background
- **THEN** the contrast ratio is at least 4.5:1

#### Scenario: Body text contrast in dark theme
- **WHEN** default body text is drawn on the default dark background
- **THEN** the contrast ratio is at least 4.5:1

#### Scenario: Control boundary contrast
- **WHEN** a default control border or equivalent visual boundary is drawn on its adjacent background
- **THEN** the contrast ratio is at least 3:1 in both themes

### Requirement: Published token outputs
The token package SHALL publish CSS custom properties and TypeScript constants generated from the DTCG source. Generated files MUST NOT be edited by hand.

#### Scenario: CSS variables match the source
- **WHEN** tokens are built from the DTCG source
- **THEN** each published semantic token is available as a CSS custom property for the active theme

#### Scenario: TypeScript constants match the source
- **WHEN** tokens are built from the DTCG source
- **THEN** TypeScript constants expose the same token names as the CSS output

### Requirement: Token reference documentation
Storybook SHALL show a token reference for both themes, including names, resolved values, and tier.

#### Scenario: Token reference lists both themes
- **WHEN** a reader opens the Storybook token reference
- **THEN** light and dark values for the published tokens are visible
