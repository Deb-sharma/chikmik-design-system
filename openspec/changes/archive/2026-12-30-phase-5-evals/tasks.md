# Tasks

## 1. Eval workspace

- [x] 1.1 Add `@chikmik/evals` as an npm workspace with declared dependencies, TypeScript, and lint package-dir coverage, then verify `npm install` and lint succeed
- [x] 1.2 Add a root `npm run evals` command that builds catalog deps and runs the eval CLI, then verify the script exists in the root package.json

## 2. Golden prompts

- [x] 2.1 Load YAML prompts and reject a file missing `must_include`, `must_bind`, or `must_not_include`, then verify loader tests cover a valid file and a missing field
- [x] 2.2 Add at least 20 golden prompts covering sales, alerts, forms, charts, layout, and avoid cases, then verify the loader reports 20 or more prompts and every `must_include` name is in the core catalog
- [x] 2.3 Document the prompt fields in `evals/README.md`, then verify the README names `must_include`, `must_bind`, and `must_not_include`

## 3. Provider and scoring

- [x] 3.1 Add a swappable provider contract, a fake test provider, and an OpenAI-compatible default that reads `CHIKMIK_EVAL_API_KEY`, then verify a test can score prompts with the fake provider
- [x] 3.2 Score first-try validity with `@chikmik/catalog/validator` and pass or fail using `must_include`, `must_bind`, and `must_not_include`, then verify unit tests cover invalid JSON, a missing component, a missing binding, and a forbidden component
- [x] 3.3 Write a report with first-try validity and pass rate and redact the API key, then verify a report fixture contains both rates and does not contain the key
- [x] 3.4 Skip the live run with a clear message and exit 0 when no key is set, then verify the skip test prints the message and does not call a provider

## 4. CI and docs

- [x] 4.1 Run `npm run evals` in CI after tests, then verify the workflow includes that command
- [x] 4.2 Write `docs/run-evals.md`, update the root README commands and package map, and add `docs/decisions/eval-provider.md`, then verify the documented skip path matches the runner

## 5. Phase 5 integration

- [x] 5.1 Run lint, typecheck, unit tests, and `npm run evals` with no key set, then verify CI-equivalent commands succeed and the eval command skips cleanly

## Workflow follow-up

- Stop after phase 5, show changed files and test output, and wait for approval before applying phase 6.
- Archive this change after review so `catalog-evals` lands under `openspec/specs/`.
