# Proposal

## Why

Chikmik is an open source design system that any console or UI can use. Its main purpose is to be machine-readable for AI: tokens, and later contracts and A2UI catalogs, so models can compose screens from a known component set. The repository is empty. Phase 1 establishes the monorepo, theming foundation, and quality gates so later component and catalog work can land without rework.

## What Changes

- Create an npm workspaces monorepo with TypeScript strict mode, committed `package-lock.json`, and `npm ci` in CI.
- Add package and app layout stubs: `packages/tokens`, `packages/contracts`, `packages/elements`, `packages/catalog`, `apps/storybook`, plus placeholders for `apps/demo` and `evals`.
- Ship `@chikmik/tokens`: DTCG 2025.10 JSON in primitive, semantic, and component tiers; Style Dictionary output as CSS variables and TypeScript constants; light and dark themes.
- Use a neutral console palette, system font stack, and 4px spacing scale. Include status, severity, and chart-series colors. Text and controls meet WCAG 2.2 AA contrast. Hosts override semantic tokens only.
- Pin one Zod copy at `^3.25.76`, imported from `"zod"`. JSON Schema generation uses `zod-to-json-schema`. No components consume Zod in this phase; the pin is repo-wide from the start.
- Use plain CSS only. No Sass, SCSS, Less, or Tailwind.
- Add lint that rejects undeclared imports, CI, Storybook token reference for both themes, root and tokens READMEs, `docs/decisions/`, and `.cursor/rules` with the project rules.
- Define the placeholder `catalogId` `https://example.com/catalogs/chikmik/v1` in one place for later phases. Replace it before the first release or the first saved report.
- Initialize git and use `https://github.com/Deb-sharma/chikmik-design-system` as the public remote. Do not push unless asked.

Out of scope for this change: Lit components, contracts, A2UI catalogs and adapters, validator, demo app, evals, Changesets release, MCP wrapper, application backends.

## Capabilities

### New Capabilities

- `design-tokens`: Three-tier DTCG tokens, light and dark themes, semantic overrides, contrast, and generated CSS/TS outputs that later components consume.

### Modified Capabilities

- None. The project has no existing specs.

## Impact

- New repository contents under `packages/`, `apps/storybook/`, `docs/`, `.cursor/rules/`, and CI config.
- New dependencies: TypeScript, Style Dictionary, Storybook, ESLint, Vitest, Zod `^3.25.76`, `zod-to-json-schema`.
- Public GitHub repo `Deb-sharma/chikmik-design-system` is currently empty and is the intended remote.
- Later phases depend on token names, theme switching, and the Zod pin decided here.
