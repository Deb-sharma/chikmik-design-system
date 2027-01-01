# Tasks

## 1. Node-safe host helpers

- [x] 1.1 Add `readSurface` that accepts a flat payload or A2UI messages, then verify unit tests cover both shapes and an unreadable payload
- [x] 1.2 Add `catalogPrompt` that builds prompt text from the generated core catalog, then verify the prompt names `Button`, required `label`, and the catalog Button guidance
- [x] 1.3 Add `normalizePayload` for flatten, id repair, alias repair, unknown-property drop, and missing display fields, then verify Button `text` becomes `label` and a nested map becomes a flat list
- [x] 1.4 Export those helpers from `@chikmik/catalog/host` with no browser imports, then verify a Node test imports the host entry and builds a prompt
- [x] 1.5 Document the host entry in the catalog README, then verify the documented Node example runs

## 2. Browser mount helper

- [x] 2.1 Add `mountSurface` that loads tokens and elements, sets theme, validates, and replaces the host tree, then verify a Playwright or browser test mounts a valid sales payload
- [x] 2.2 Reject an invalid payload in `mountSurface` without rendering it, then verify the host stays empty or keeps the previous tree and the helper returns the validation errors
- [x] 2.3 Document `mountSurface` in the catalog README, then verify the documented browser example matches the export

## 3. Demo uses the public helpers

- [x] 3.1 Switch demo payload reading to `@chikmik/catalog/host`, then verify sales, security, chat, and report pages still render their recorded screens
- [x] 3.2 Remove the private demo `readSurface` helper, then verify the demo build uses only public package exports
- [x] 3.3 Run the demo Playwright suite, then verify each demo page still has a passing check

## 4. Integration

- [x] 4.1 Run lint, typecheck, catalog unit tests, and the demo Playwright suite, then verify those commands succeed
- [x] 4.2 Confirm `@chikmik/catalog/validator` and `@chikmik/catalog/host` still import no browser code, then verify both Node import checks pass

## Workflow follow-up

- Apply this change only after the plan is reviewed.
- Publish a new catalog version in a later release change.
- Later host apps adopt the published helpers in their own changes.
- Archive this change after review.
