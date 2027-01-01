# Use the catalog in an app

1. Install `@chikmik/tokens`, `@chikmik/elements`, and `@chikmik/catalog` at `0.1.0` or later.
2. Read a recorded or model payload with `readSurface` from `@chikmik/catalog/host`.
3. Optionally repair common model mistakes with `normalizePayload`, then validate with `validatePayload`.
4. Mount a valid tree with `mountSurface` from `@chikmik/catalog`, or render with `renderCatalogTree` after importing tokens and elements yourself.
5. Keep elements A2UI-free. Pass data through properties. Do not fetch inside a component.

```js
import { catalogPrompt, normalizePayload, readSurface, validatePayload } from "@chikmik/catalog/host";
import { mountSurface } from "@chikmik/catalog";

const prompt = catalogPrompt();
const repaired = normalizePayload(modelPayload);
const surface = readSurface(repaired);
const result = mountSurface(document.querySelector("#surface"), repaired, { theme: "light" });
```

`@chikmik/catalog/host` imports no browser code. `mountSurface` loads tokens and elements, sets `data-theme` when asked, and does not render an invalid payload.

The demo in `apps/demo` is the reference host. It uses public package exports only and stays offline by default. Pages: sales, security, chat, saved report, and gallery. The inspector shows A2UI JSON, data model, events, and validator result. Optional live mode keeps the model key on a local server.
