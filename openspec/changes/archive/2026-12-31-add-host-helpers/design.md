# Design

## Context

See `proposal.md` for motivation. Requirements live in `specs/`.

Current state:
- `@chikmik/catalog` exports `coreCatalog`, `renderCatalogTree`, and adapters. Hosts still load tokens and elements themselves.
- `@chikmik/catalog/validator` is Node-safe and already accepts a flat `{ components, dataModel }` payload or A2UI messages.
- `apps/demo/src/payload.ts` has a private `readSurface` for recordings. Hosts often copy a similar reader and a large repair/prompt layer.

Constraints: catalogs stay self-contained, generated files stay generated, the validator entry stays free of browser code, and host helpers stay small.

## Goals / Non-Goals

**Goals:**
- One Node-safe host entry for read, prompt, and repair.
- One browser mount helper that replaces the previous tree in a host node.
- Simple functions a host can call without learning catalog internals.

**Non-Goals:**
- A model client, chat widget, or host-specific route.
- Changing validator pass/fail rules.
- Publishing npm packages in this change.

## Decisions

### Node-safe `@chikmik/catalog/host`

Add `packages/catalog/src/host-entry.ts` and export it as `@chikmik/catalog/host`. It imports catalog JSON, `readSurface`, `catalogPrompt`, `normalizePayload`, and re-exports `validatePayload`. It MUST NOT import adapters, Lit, or `render.ts`.

Putting these helpers on the main catalog export was rejected because that export loads browser adapters. Putting them on the validator entry was rejected because validation and host repair are different jobs.

### Browser `mountSurface`

Add `mountSurface(host, payload, options?)` on `@chikmik/catalog`. It:
1. imports `@chikmik/tokens/css` and `@chikmik/elements`
2. sets `host.dataset.theme` when `options.theme` is `light` or `dark`
3. reads and validates the payload
4. replaces `host` children
5. appends `renderCatalogTree(...)` only when validation passes

Return the validation result so the host can show errors as text.

A React chat component was rejected because Chikmik hosts are not all React, and elements must stay fetch-free.

### Generate the prompt from the catalog

`catalogPrompt()` walks `coreCatalog.components` and writes one short block per component: name, required fields, allowed properties, and the generated description. Add a few fixed lines for JSON-only replies, flat ids, and `{ "@path": "/..." }` bindings.

Hand-written component guidance was rejected because contracts already generate those descriptions.

### Keep repair small

`normalizePayload` does only the repairs hosts already needed:
- flatten a component map or nested children into a list
- sanitize ids to the catalog id pattern
- copy Button/Form/Select `text` onto `label` when `label` is missing
- copy Text `label` onto `text` when `text` is missing
- copy DataTable column `id` onto `key`
- drop unknown properties
- fill a missing required display field from the component id

Do not invent chart series or table rows. After repair, the host still calls `validatePayload`.

### Demo uses the public helpers

`apps/demo` imports `readSurface` from `@chikmik/catalog/host` and mounts with `mountSurface` or keeps the inspector path but reads through the public helper. Private `readSurface` in `payload.ts` goes away.

## Risks / Trade-offs

- [Repair hides model mistakes] → Keep repair limited and still validate. Invalid payloads stay invalid.
- [Host entry accidentally imports browser code] → Add a Node test that imports `@chikmik/catalog/host` and builds a prompt.
- [Demo inspector needs the raw payload] → Keep inspector input as the original recording; use the public reader only to get components and data.

## Migration Plan

1. Land the helpers and demo switch in this repo.
2. Publish a new catalog version in a later release change.
3. Later hosts then drop copied prompt, repair, and mount code.

Rollback is to keep hosts on the current catalog exports. No data migration.
