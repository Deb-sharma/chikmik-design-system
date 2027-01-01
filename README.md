# Chikmik design system

Chikmik is an open source design system that any console or UI can use. Its main purpose is to be machine-readable for AI: tokens, component contracts, and A2UI catalogs, so models can compose screens from a known component set.

Architecture, host integration, and the LLM consumption loop are in `docs/architecture.md`.

## Setup

Use Node 22 or later and npm. Do not use pnpm or Yarn.

```bash
npm install
```

CI uses a clean install:

```bash
npm ci
```

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install workspace dependencies |
| `npm ci` | Clean install from `package-lock.json` |
| `npm run lint` | ESLint, including undeclared imports |
| `npm run generate` | Generate types, Storybook docs, and the core catalog |
| `npm run check:generated` | Fail if generated files are stale |
| `npm test` | Package tests, including browser tests |
| `npm run build:tokens` | Build CSS variables and TypeScript constants |
| `npm run storybook` | Start Storybook at http://127.0.0.1:6006 |
| `npm run build:storybook` | Build the static Storybook |
| `npm run demo` | Start the sales demo at http://127.0.0.1:4178 |
| `npm run evals` | Run catalog evals, or skip cleanly when no key is set |
| `npm run typecheck` | TypeScript strict check |
| `npm run changeset` | Record a version bump for the next release |
| `npm run version` | Apply pending Changesets and bump package versions |
| `npm run release` | Build the libraries and publish them |

## Storybook

```bash
npm run storybook
```

Open http://127.0.0.1:6006. **Tokens / Reference** lists token names, tiers, and light and dark values. Component pages for the core set, including KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart, show generated contract docs and a story for every state.

## Demo

```bash
npm run demo
```

Open http://127.0.0.1:4178. The demo includes sales, security, chat, saved report, and gallery pages, plus an inspector. See `docs/architecture.md` for the system design and `docs/use-catalog-in-an-app.md` for the host steps.

## Package map

| Path | Package | Status |
| --- | --- | --- |
| `packages/tokens` | `@chikmik/tokens` | DTCG tokens, themes, generated CSS and TS. Publishable `0.1.0`. |
| `packages/contracts` | `@chikmik/contracts` | Contracts and generators for the core set. Publishable `0.1.0`. |
| `packages/elements` | `@chikmik/elements` | Core elements, including KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart. Publishable `0.1.0`. |
| `packages/catalog` | `@chikmik/catalog` | Core catalog, adapters, `@chikmik/catalog/validator`, `@chikmik/catalog/host`, and `mountSurface`. `catalogId` is in `packages/catalog/src/catalog-id.ts`. Publishable `0.1.0`. |
| `apps/storybook` | `@chikmik/storybook` | Token reference and generated component pages. Private. |
| `apps/demo` | `@chikmik/demo` | Sales, security, chat, saved report, gallery, inspector, optional live mode. Private. |
| `evals` | `@chikmik/evals` | Golden prompts and a runner that reports first-try validity and pass rate. Private. |

## Use in an app

```bash
npm install @chikmik/tokens @chikmik/elements
```

```ts
import "@chikmik/tokens/css";
import "@chikmik/elements";
```

For generated screens, also install `@chikmik/catalog` and follow `docs/use-catalog-in-an-app.md`. A host can read, prompt, repair, and mount a surface with `@chikmik/catalog/host` and `mountSurface`.

## Theming

Hosts import `@chikmik/tokens/css` and set `data-theme="light"` or `data-theme="dark"` on `document.documentElement` or on a surface wrapper. Override semantic CSS variables only. Do not fork components to restyle them.

## Catalog id

The production catalog id is `https://chikmik.com/catalogs/core/v1`. It lives only in `packages/catalog/src/catalog-id.ts`. Catalog v1 is independent of the npm package version.

## Release

`main` is the release branch. The first library version is `0.1.0`. Move to `1.0.0` when a host can install and use the packages from the registry.

1. Land the change on `main` with green CI.
2. Run `npx changeset` for later user-facing changes.
3. Run `npm run version` and `npm install`, then commit the version bump.
4. Tag the release commit, for example `v0.1.0`.
5. Log in to npm, then run `npm run release`.

`@chikmik/storybook`, `@chikmik/demo`, and `@chikmik/evals` are private and are not published.
