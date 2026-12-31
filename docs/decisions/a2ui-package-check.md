# A2UI package check

Checked at phase 2 apply time against installed packages:

- `@a2ui/lit@0.17.3`
- `@a2ui/web_core@0.19.1`
- `zod@3.25.76`

## Disagreements

- The A2UI custom-catalog guide says a custom catalog can mix with the basic catalog. This project keeps catalogs self-contained and does not register the basic catalog.
- Official catalog ids often end in `/catalog.json`. The placeholder id is `https://example.com/catalogs/chikmik/v1`.
- `@a2ui/lit` re-exports `A2uiLitElement` from `@a2ui/web_core/universal`. Adapters may import it from `@a2ui/lit`.
- `Catalog` accepts `protocolVersion` as the second constructor argument: `new Catalog(id, '1.0', components, functions)`.
- A2UI packages depend on Zod 3. The repo stays on `zod@^3.25.76`.

These disagreements are recorded. Adapter code follows the installed package types.

## Phase 3 recheck

`@a2ui/web_core/validation` does not import Lit in its own files. Its integrity checker imports `../catalog/types.js`, which also does not import Lit directly. `PayloadValidator` still throws on the first failure and needs a `Catalog` instance.

`ChildList` is a list of component ids or `{ componentId, path }`. `Child` is one component id. `A2uiSurface` renders a `SurfaceModel` and registers `a2ui-surface`. `A2uiController` is re-exported from `@a2ui/web_core/universal` and implements Lit's `ReactiveController`.

The Chikmik validator does not import `@a2ui/web_core` or `@a2ui/lit`. The sales demo renders through catalog adapters so elements stay A2UI-free and the basic catalog stays unregistered.
