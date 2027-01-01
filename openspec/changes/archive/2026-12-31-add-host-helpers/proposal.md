# Proposal

## Why

A2UI hosts currently copy catalog glue: they unwrap payloads, load tokens and elements, render a tree, build a model prompt from catalog text, and repair common model mistakes. The demo app already has a private `readSurface` helper. That work belongs in Chikmik so a host can stay small and use one public API.

## What Changes

- Add a Node-safe host entry, `@chikmik/catalog/host`, with simple helpers: `readSurface`, `catalogPrompt`, and `normalizePayload`. This entry MUST import no browser code.
- Add `mountSurface` on `@chikmik/catalog` so a browser host can load tokens, register elements, set `data-theme`, and render one tree into a host node.
- Generate `catalogPrompt` text from the core catalog, which is itself generated from contracts. Do not hand-edit generated prompt files.
- Keep `normalizePayload` small and catalog-driven: flatten nested component maps, map common aliases such as Button `text` to `label`, drop unknown properties, and fill a missing required label, title, text, or message from the component id. Validation still decides whether the payload is valid.
- Update the demo to use the public helpers instead of private payload and surface glue.
- Document the host helpers in the catalog README.

Out of scope: Gemini or any model client, chat UI, host-specific routes, publishing a new npm version, and changing validator error rules.

## Capabilities

### New Capabilities

- `catalog-host`: Public helpers that let a host read, prompt, repair, and mount a Chikmik catalog surface with little local code.

### Modified Capabilities

- `demo-app`: The demo uses the public host helpers instead of private payload readers and render glue.

## Impact

- New `@chikmik/catalog/host` export and `mountSurface` on `@chikmik/catalog`.
- Demo `payload.ts` and `surface.ts` switch to the public helpers.
- Catalog README gains a short host example.
- Later hosts can drop copied catalog code after they depend on the new package version.
