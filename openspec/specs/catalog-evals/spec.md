# catalog-evals Specification

## Purpose

Measures whether a model can compose valid Chikmik catalog screens from golden prompts, and reports first-try validity and pass rate without requiring a key in CI.

## Requirements

### Requirement: Golden prompt set
The eval suite SHALL include at least 20 golden prompts stored as YAML. Each prompt MUST declare `must_include`, `must_bind`, and `must_not_include`. Prompts MUST target the core catalog and MUST use fictional data only.

#### Scenario: Prompt file lists required checks
- **WHEN** a reader opens a golden prompt
- **THEN** `must_include`, `must_bind`, and `must_not_include` are present

#### Scenario: Suite has at least twenty prompts
- **WHEN** the eval suite is loaded
- **THEN** at least 20 golden prompts are available

### Requirement: Swappable model provider
The eval runner SHALL call a model through a swappable provider. The API key MUST be read from an environment variable. The key MUST NOT appear in prompts, reports, or client-side code.

#### Scenario: Provider can be replaced
- **WHEN** a host supplies a different provider that implements the same call contract
- **THEN** the runner scores prompts with that provider

#### Scenario: Key stays out of reports
- **WHEN** an eval run writes its report
- **THEN** the report does not contain the API key

### Requirement: First-try validity and pass rate
The runner SHALL score the model's first response for each prompt. A response is valid when it passes catalog validation. A response passes when it is valid and satisfies that prompt's `must_include`, `must_bind`, and `must_not_include` checks. The report MUST include first-try validity and pass rate.

#### Scenario: Invalid first response lowers validity
- **WHEN** a model's first response fails catalog validation
- **THEN** that prompt counts as invalid on the first try

#### Scenario: Missing required component fails the prompt
- **WHEN** a valid first response omits a component named in `must_include`
- **THEN** that prompt fails

#### Scenario: Forbidden component fails the prompt
- **WHEN** a first response includes a component named in `must_not_include`
- **THEN** that prompt fails

#### Scenario: Missing required binding fails the prompt
- **WHEN** a valid first response omits a binding named in `must_bind`
- **THEN** that prompt fails

#### Scenario: Report includes both rates
- **WHEN** an eval run with a key finishes
- **THEN** the report states first-try validity and pass rate

### Requirement: Skip when no key is set
The runner SHALL skip the live model run when no API key is set. It MUST print a clear skip message and MUST exit successfully so CI can pass without a key.

#### Scenario: Missing key skips the run
- **WHEN** the eval command runs with no API key in the environment
- **THEN** it prints a skip message and exits successfully without calling a model
