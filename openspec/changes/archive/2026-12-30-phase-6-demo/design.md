# Design

## Context

See proposal.md for motivation. Specs for this change update `demo-app`.

`apps/demo` is a single sales page. `main.ts` renders recorded A2UI through `renderCatalogTree`, validates with `@chikmik/catalog/validator`, and switches Default, Loading, Empty, Error, and Invalid recordings. There is no router, inspector, live server, or other page. Playwright covers only the sales page. The demo uses public package exports and token-only CSS.

Carry forward: public exports only, A2UI-free elements, text-only rendering, placeholder `catalogId` in one module, renderer setup free of page globals, check installed `@a2ui/lit` and `@a2ui/web_core` types before changing catalog render code, docs in the same phase.

## Goals / Non-Goals

**Goals:**

- Finish the planned demo pages on the existing Vite host
- Show inspector data beside every generated screen
- Keep the default path offline and Playwright-testable without a key
- Keep live-mode secrets on the local Node server

**Non-Goals:**

- Production catalog id or Changesets
- Security domain catalog
- MCP wrapper
- Computing forecasts or querying real backends

## Decisions

### Pages and routing

Keep one Vite app. Use hash routes so preview and Playwright stay simple: `#/sales`, `#/security`, `#/chat`, `#/report`, `#/gallery`. Default `/` goes to sales so existing sales tests can keep working after a small selector update if needed.

A shared shell owns nav, theme, and the inspector slot. Each page module renders its own recordings.

Alternative considered: separate HTML files per page. Rejected because the inspector, theme, and live-mode flag would be copied five times.

### Page compositions

All generated pages use the core catalog. No security domain catalog.

- Sales: keep the current Column, filters, ForecastChart, and DataTable recording.
- Security: Column with Select severity filter, Alert list, and Button that opens Modal for confirm. Modal still opens only after the user activates the trigger.
- Chat: a message list in a narrow container. At least two messages each host an independent generated surface with its own data model.
- Report: load a saved fixture with layout, data snapshot, ISO time, and `CATALOG_ID`. Render read-only. Print CSS hides nav and inspector and keeps the report text.
- Gallery: mount published elements directly, with a light/dark switch on the gallery surface.

Each generated page includes loading, empty, error, and invalid-output recordings where those states apply.

### Inspector

Beside each generated screen, render four text panels: A2UI JSON, data model, events, validator result. Use `textContent` only. Listen for composed catalog events on that surface and append event name plus detail.

Invalid recordings still fill the inspector with the payload and the validator errors, and they do not render a fake valid tree.

### Live mode

Add a small Node server in `apps/demo`. It reads `CHIKMIK_DEMO_API_KEY`. If the key is missing, the server reports live mode unavailable and the UI stays on recordings.

When a key is set, the browser posts a prompt to the local server. The server calls the model and returns A2UI JSON. The browser validates and renders it. The key never appears in Vite env injection, HTML, or client bundles.

If phase 5 has landed, reuse the eval provider contract. If not, keep a local fetch helper with the same request shape so phase 5 can replace it later.

`npm run demo` stays the offline Vite server. Add `npm run demo:live` to start Vite plus the local model server.

Playwright covers offline pages only. A Node test checks that the live server refuses to start model calls without a key and that built client assets do not contain a planted test key.

### Catalog id on reports

Saved reports store the current `CATALOG_ID`. The placeholder stays until a real id is chosen. Phase 7 still owns versioned release ids.

### Docs and accessibility

Update `apps/demo/README.md`, root README demo section, `docs/use-catalog-in-an-app.md`, and `docs/accessibility.md` for nav, inspector, chat reflow, print, and Modal confirm. Add decision records for hash routing, live-mode key handling, and keeping the placeholder catalog id on the first saved report.

## Risks / Trade-offs

- [Hash routes change sales URLs] → Keep `/` as sales and update Playwright only if selectors move.
- [Chat surfaces share one data model] → Give each message its own model object and event listener.
- [Live key leaks through Vite] → Server-only env var; test built assets for the key string.
- [Print includes inspector chrome] → Print stylesheet hides nav and inspector.
- [Phase 5 not applied] → Live mode uses a local helper; recorded pages do not depend on evals.

## Migration Plan

No production consumers. Rollback is restoring the single sales page. Catalog packages stay.

## Open Questions

None. Catalog id, live-mode env var, and hash routing are recorded as assumptions.
