# Proposal

## Why

The core catalog and validator can check a payload, but there is no way to measure whether a model composes valid Chikmik screens on the first try. Phase 5 adds catalog evals so hosts can score golden prompts without a backend in CI.

## What Changes

- Replace the `evals/` placeholder with at least 20 golden prompts in YAML. Each prompt MUST declare `must_include`, `must_bind`, and `must_not_include`.
- Add a runner with a swappable model provider. The API key MUST come from an environment variable and MUST NOT be written into prompts, reports, or the browser.
- Score each prompt against the core catalog and `@chikmik/catalog/validator`. Report first-try validity and pass rate.
- Skip the live model run cleanly, with a clear message, when no key is set. CI MUST still pass in that case.
- Add `docs/` guidance for running evals, update the root README and `evals/README.md`, and add a decision record for the provider interface and skip behaviour.
- Depend on phases 1 through 4 landing first so evals can use the full core catalog.

Out of scope: remaining demo pages, inspector, live demo mode, Changesets release, security catalog, MCP wrapper.

Assumptions: the first provider talks to an OpenAI-compatible HTTP API; the key is read from `CHIKMIK_EVAL_API_KEY`; `evals/` becomes an npm workspace so the runner can declare its own dependencies; phase 6 is planned as a separate change.

## Capabilities

### New Capabilities

- `catalog-evals`: Golden prompts, a swappable model runner, first-try validity and pass-rate reporting, and a clean skip when no key is set.

### Modified Capabilities

- None. Validator, catalog, and contract requirements stay as they are. Evals consume those existing behaviours.

## Impact

- New eval workspace, YAML prompts, runner, and tests that do not need a live key.
- Root scripts, lint package dirs, and CI gain an eval command that skips without a key.
- Later demo live mode can reuse the same provider boundary, but that work waits for phase 6.
