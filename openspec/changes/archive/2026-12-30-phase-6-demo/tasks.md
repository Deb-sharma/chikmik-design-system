# Tasks

## 1. Demo shell and inspector

- [x] 1.1 Add hash routes and a shared shell with nav, theme, and inspector slot, then verify `/` still opens the sales page and each planned route is reachable
- [x] 1.2 Render inspector panels for A2UI JSON, data model, events, and validator result as text, then verify Playwright sees those panels on the sales page and records a control event
- [x] 1.3 Keep existing sales recordings and invalid-output handling, then verify the current sales Playwright tests still pass
- [x] 1.4 Document the new routes and inspector in `apps/demo/README.md`, then verify the README lists sales, security, chat, report, and gallery

## 2. Security page

- [x] 2.1 Add recorded security A2UI with alerts, severity filter, and confirm Modal, then verify the default page shows alerts and the filter
- [x] 2.2 Open the confirm dialog only after a user action and add loading, empty, error, and invalid recordings, then verify Playwright covers confirm and the invalid state
- [x] 2.3 Document the security page in the demo README, then verify the README names alerts, severity filter, and confirm dialog

## 3. Chat page

- [x] 3.1 Render generated screens inside chat messages in a narrow container, then verify Playwright finds a catalog screen inside a message
- [x] 3.2 Give each chat surface its own data model and add recorded error and invalid cases, then verify changing one surface does not change the other
- [x] 3.3 Document chat surfaces in the demo README, then verify the README mentions independent surfaces in messages

## 4. Saved report and gallery

- [x] 4.1 Add a saved report fixture with layout, snapshot, time, and `CATALOG_ID`, render it read-only, and add print CSS, then verify Playwright sees catalog version and time and report controls do not edit the snapshot
- [x] 4.2 Add a component gallery with a light and dark theme switch using public element exports, then verify Playwright switches the gallery theme
- [x] 4.3 Document report print behaviour and the gallery theme switch, then verify the demo README describes both pages

## 5. Live mode

- [x] 5.1 Add a local Node server that reads `CHIKMIK_DEMO_API_KEY` and keeps live mode off when the key is missing, then verify a Node test shows recorded pages still work with no key
- [x] 5.2 Proxy model calls through the server and keep the key out of client assets, then verify a build test with a planted key does not find that key in browser files
- [x] 5.3 Add `npm run demo:live` and document that the key stays on the server, then verify the documented offline `npm run demo` command still starts without a key

## 6. Docs and accessibility

- [x] 6.1 Update the root README, `docs/use-catalog-in-an-app.md`, and `docs/accessibility.md` for the new pages, inspector, chat reflow, and print, then verify those files name the new pages and remaining WCAG gaps
- [x] 6.2 Add decision records for hash routing, live-mode key handling, and the placeholder catalog id on saved reports, then verify each record names the rejected alternative

## 7. Phase 6 integration

- [x] 7.1 Run lint, typecheck, demo Playwright tests, and a production demo build with no live-mode key, then verify CI-equivalent commands succeed and every demo page has a Playwright check

## Workflow follow-up

- Apply phase 6 after phase 5 is reviewed, unless recorded pages are implemented first and live mode waits for the eval provider.
- Stop after phase 6, show changed files and test output, and wait for approval before phase 7.
- Archive this change after review so the updated `demo-app` spec lands under `openspec/specs/`.
