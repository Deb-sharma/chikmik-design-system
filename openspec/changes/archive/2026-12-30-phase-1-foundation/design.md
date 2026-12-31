# Design

## Context

See proposal.md for motivation. The repo currently holds only the build prompt and OpenSpec scaffolding. There is no git history. The public GitHub remote `https://github.com/Deb-sharma/chikmik-design-system` exists and is empty.

Phase 1 constraints from the prompt and later decisions:

- npm workspaces only; commit `package-lock.json`; `npm ci` in CI
- TypeScript strict
- DTCG 2025.10 source
- Style Dictionary for CSS variables and TS constants
- Plain CSS only
- Zod `^3.25.76` from `"zod"`, one copy, JSON Schema via `zod-to-json-schema`
- Self-contained Chikmik catalogs later; do not mix A2UI basic catalog
- Placeholder `catalogId` `https://example.com/catalogs/chikmik/v1` in one module
- Storybook token reference in both themes
- Docs in the same phase as the code

A2UI packages are not required to implement tokens. Pin Zod now so phase 2 does not introduce a second copy.

## Goals / Non-Goals

**Goals:**

- A workspace layout that later packages can fill without moving files
- Token source, build, theme switching, contrast checks, and Storybook reference
- Lint, CI, and Cursor rules that later phases inherit
- Decision records for the choices below

**Non-Goals:**

- Lit components, contracts, catalog generation, adapters, validator
- Demo app pages, evals, Changesets publish
- DTCG resolver files; Style Dictionary 5.8.1 does not fully support the resolver module
- Pushing to GitHub unless asked

## Decisions

### Token source and build

Author tokens as DTCG 2025.10 JSON with `$type` and `$value`. Keep values in the subset Style Dictionary 5.8.1 already emits: structured or hex colors, dimension objects or px strings, font family stacks, and aliases.

Do not author a DTCG resolver document in this phase. Light and dark themes are two semantic color sets. The build emits:

- `:root` / `[data-theme="light"]` variables
- `[data-theme="dark"]` variables
- TypeScript constants for token names and resolved values

Hosts set `data-theme` on `document.documentElement` or on a surface wrapper so two surfaces on one page can differ.

Alternative considered: `prefers-color-scheme` only. Rejected because host UIs and saved reports need an explicit theme, including print later.

### Token tiers and override surface

```
primitive  ->  semantic  ->  component
   ^              ^
   |              |
   |         hosts override here
   |
raw palette, space, type
```

Components in later phases read only semantic and component CSS variables. Primitive variables may be published for debugging, but component CSS MUST NOT reference them.

Override path: a host redefines semantic custom properties on a wrapping element. No component fork.

### Default visual values

Neutral console palette, system UI font stack, 4px spacing. Include status (`info`, `success`, `warning`, `danger`), severity (at least low/medium/high/critical), and a categorical chart series of at least six colors, each with light and dark values.

Contrast is a build or unit check against WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and control boundaries. Fail the check rather than shipping a pretty palette that misses contrast.

### Monorepo layout

```
packages/tokens      implemented
packages/contracts   stub package.json + README
packages/elements    stub package.json + README
packages/catalog     stub package.json + README
apps/storybook       token reference
apps/demo            placeholder README
evals/               placeholder README
```

Stubs exist so later phases do not reshuffle the workspace. Local package dependencies use explicit version ranges, not `workspace:*`.

`catalogId` lives in one source module. Phase 1 can put that module in `packages/catalog` even though the catalog itself is a stub.

### Zod pin

Root and any package that needs Zod declare `zod@^3.25.76`. Import from `"zod"`. Do not install Zod 4. `zod-to-json-schema` is the JSON Schema exporter. A2UI `@a2ui/web_core@0.19.1` and `@a2ui/lit@0.17.3` depend on Zod 3; matching that pin avoids a second runtime.

### CSS

No Sass, SCSS, Less, or Tailwind. Storybook and later Lit components use plain CSS. Token output is CSS custom properties.

### Lint, test, CI

- ESLint with TypeScript, plus a rule that rejects undeclared imports
- Vitest for token build, alias resolution, and contrast
- GitHub Actions: `npm ci`, lint, test, token build, Storybook build
- Node 22

`gh` is not installed locally. Initialize git and add the remote. Leave push to the user unless they ask.

### Docs and rules

Phase 1 docs: root README, `packages/tokens` README, stub package READMEs, Storybook token reference, `docs/decisions/` for token tiers, theme switching, Zod pin, CSS choice, and catalogId placeholder, plus `.cursor/rules` with the prompt rules.

`docs/accessibility.md` starts with the contrast checks done in this phase and lists criteria not yet verified.

## Risks / Trade-offs

- [Style Dictionary 2025.10 support is incomplete] → Stay in the supported token subset; skip resolver, gradient, and exotic composites until needed.
- [Neutral palette may change when a brand arrives] → Components consume semantic tokens only, so a later primitive swap does not rewrite components.
- [Empty GitHub repo and no local `gh`] → Create the first commit locally; push only when asked, using git over HTTPS or SSH.
- [Stub packages can look unfinished] → READMEs state that contracts, elements, and catalog land in later phases.
- [Contrast checks can miss UI pairings that do not exist yet] → Check the default text, background, and control pairs now; add component-pair checks when components land.

## Migration Plan

Greenfield. No migration. Rollback is deleting the new files; there is no production consumer yet.

## Open Questions

- Whether the first commit should be pushed in this phase. Default: initialize git and add the remote, do not push unless asked.
