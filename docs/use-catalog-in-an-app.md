# Use the catalog in an app

1. Install `@chikmik/tokens`, `@chikmik/elements`, and `@chikmik/catalog` at `0.1.0` or later.
2. Import `@chikmik/tokens/css` and set `data-theme` to `light` or `dark`.
3. Validate recorded or model A2UI with `@chikmik/catalog/validator`.
4. Render a valid tree with `renderCatalogTree` from `@chikmik/catalog`.
5. Keep elements A2UI-free. Pass data through properties. Do not fetch inside a component.

The demo in `apps/demo` is the reference host. It uses public package exports only and stays offline by default. Pages: sales, security, chat, saved report, and gallery. The inspector shows A2UI JSON, data model, events, and validator result. Optional live mode keeps the model key on a local server.
