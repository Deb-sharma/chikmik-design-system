# Proposal

## Why

The demo currently shows only the offline sales page. Hosts still cannot see the security console, chat surfaces, saved reports, gallery, or the inspector that explains a generated screen. Phase 6 finishes the demo so the library can be reviewed the way a console would use it.

## What Changes

- Keep the sales page and add the remaining demo pages: security console (alerts, severity filter, confirm dialog), chat with generated screens inside messages, saved report (read-only and print), and a component gallery with a theme switch.
- Add an inspector beside each generated screen. It MUST show the A2UI JSON, data model, events, and validator result.
- Stay offline by default with recorded A2UI and fictional mock data, including loading, empty, error, and invalid-output cases. No key or backend is required for the default path.
- Add optional live mode: a small local Node server calls the model. The key MUST come from an environment variable and MUST never reach the browser. Live mode MUST stay off unless a key is set.
- Cover each page with Playwright. Update the demo README, catalog-in-an-app guide, accessibility docs, and decision records.
- Depend on phases 1 through 4. Phase 5 evals are not required to render recorded pages. Live mode MAY reuse the phase 5 provider boundary if that change has landed.

Out of scope: Changesets release, versioned production `catalogId`, security domain catalog, MCP wrapper, application backends.

Assumptions: saved reports store the current placeholder `catalogId` from `packages/catalog/src/catalog-id.ts` until a real id is chosen; live mode uses `CHIKMIK_DEMO_API_KEY` so it can be enabled separately from evals; chat pages host several independent surfaces in narrow containers.

## Capabilities

### New Capabilities

- None. This phase extends the existing demo host.

### Modified Capabilities

- `demo-app`: Adds the remaining pages, inspector, optional live mode, and Playwright coverage for each page.

## Impact

- `apps/demo` grows from one sales page to a multi-page host with inspector and optional live server.
- Playwright coverage expands to every demo page.
- Docs and accessibility notes cover the new pages, print, chat containers, and live-mode key handling.
