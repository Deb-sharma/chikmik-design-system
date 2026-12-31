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

| Path | Package | Phase 6 status |
| --- | --- | --- |
| `packages/tokens` | `@chikmik/tokens` | DTCG tokens, themes, generated CSS and TS |
| `packages/contracts` | `@chikmik/contracts` | Contracts and generators for the core set |
| `packages/elements` | `@chikmik/elements` | Core elements, including KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart |
| `packages/catalog` | `@chikmik/catalog` | Core catalog, adapters, and `@chikmik/catalog/validator`; placeholder `catalogId` is in `packages/catalog/src/catalog-id.ts` |
| `apps/storybook` | `@chikmik/storybook` | Token reference and generated component pages |
| `apps/demo` | `@chikmik/demo` | Sales, security, chat, saved report, gallery, inspector, optional live mode |
| `evals` | `@chikmik/evals` | Golden prompts and a runner that reports first-try validity and pass rate |

## Theming

Hosts import `@chikmik/tokens/css` and set `data-theme="light"` or `data-theme="dark"` on `document.documentElement` or on a surface wrapper. Override semantic CSS variables only. Do not fork components to restyle them.

## Catalog id

The placeholder catalog id is `https://example.com/catalogs/chikmik/v1`. Change it in `packages/catalog/src/catalog-id.ts` before the first release or the first saved report.

## Release

Changesets and publishing land in phase 7.
