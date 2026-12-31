# Design

## Context

See proposal.md for motivation. Specs for this change are `catalog-evals`.

Phases 1 through 4 are archived. The core catalog already lists the full planned component set. `@chikmik/catalog/validator` runs in Node and returns `{ ok, errors }`. `evals/` is a README placeholder and is not an npm workspace. ESLint package dirs and CI do not mention evals. Root scripts have no eval command.

Carry forward: npm only, each package declares every import, validator entry stays browser-free, catalogs stay self-contained, docs land in the same phase.

## Goals / Non-Goals

**Goals:**

- A Node eval runner that scores first-try catalog output
- Golden prompts that cover the core catalog, including avoid cases
- CI that stays green when no key is set
- Tests that score recorded model output without calling a live model

**Non-Goals:**

- Demo pages, inspector, and live demo mode
- Retry loops or multi-turn repair scoring
- Publishing eval results as a hosted service
- Changing validator or catalog requirements

## Decisions

### Workspace and command

Add `evals` to npm workspaces as `@chikmik/evals`. The runner lives there so YAML, HTTP, and test dependencies stay declared in that package. Root script `npm run evals` builds catalog deps, then runs the eval CLI.

Add `evals` to the ESLint package-dir list and TypeScript project references.

Alternative considered: a root script with no package. Rejected because undeclared-import lint needs a package that owns the runner's dependencies.

### Prompt files

Store one YAML file per prompt under `evals/prompts/`. Required fields:

- `id`
- `prompt`
- `must_include`: catalog component type names that must appear
- `must_bind`: `@path` values that must appear on the named components or in the payload
- `must_not_include`: catalog or invented type names that must not appear

Optional `dataModel` gives the model fictional host data. At least 20 prompts. Cover sales, security-shaped alerts, forms, charts, layout, and negative cases such as "do not use Modal" or "do not invent Sparkline".

The runner loads every YAML file, rejects a file missing a required field, and fails if fewer than 20 prompts load.

### Provider

Define a small provider contract: given system and user text, return the model's first text response. The default provider posts to an OpenAI-compatible chat completions HTTP API. Base URL and model name come from env vars with documented defaults. The key comes from `CHIKMIK_EVAL_API_KEY`.

A fake provider used in tests returns fixture text. Hosts can pass another provider that implements the same contract.

The system prompt includes the core catalog id, component names, and contract descriptions. Ask the model to return A2UI JSON only.

Alternative considered: hard-code one vendor SDK. Rejected because the prompt asks for a swappable provider and a later demo live mode should reuse the same boundary.

### Scoring

Parse the first response as JSON. Accept the same payload shapes the validator already accepts: a message list, one message, or `{ components, dataModel }`.

1. First-try validity: `validatePayload` succeeds.
2. Pass: valid, every `must_include` type is present, every `must_bind` path is present, and no `must_not_include` type is present.

Do not retry. Do not send validator errors back to the model in this phase.

Report totals and per-prompt results: valid or not, pass or fail, and the failed checks. Never write the API key.

Rates:

- first-try validity = valid count / prompt count
- pass rate = pass count / prompt count

### Skip and CI

If `CHIKMIK_EVAL_API_KEY` is unset or empty, print a clear skip message, write no model report, and exit 0.

CI runs `npm run evals` after tests. Unit tests for loading, scoring, skip, and report redaction use the fake provider and do not need a key.

### Docs

Write `docs/run-evals.md`, replace `evals/README.md`, update the root README package map and commands, and add `docs/decisions/eval-provider.md`.

## Risks / Trade-offs

- [Live model cost and flakiness] → CI skips without a key; scoring tests use fixtures.
- [Model wraps JSON in markdown] → Strip a single fenced block before parse; still count other wrappers as invalid.
- [Prompt set drifts from the catalog] → Fail the suite if a `must_include` name is not in the core catalog.
- [Key leak in logs] → Redact the env var from reports and error text.

## Migration Plan

No production consumers. Rollback is removing the eval workspace, root script, and CI step. Catalog and validator stay.

## Open Questions

None. Provider defaults and the env var name are recorded as assumptions.
