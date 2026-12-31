# Tasks

## 1. Monorepo and quality gates

- [x] 1.1 Create npm workspaces, root `package.json`, TypeScript strict config, and `.gitignore`, then verify `npm install` writes `package-lock.json`
- [x] 1.2 Add stub packages for `contracts`, `elements`, and `catalog`, plus placeholders for `apps/demo` and `evals`, then verify each stub has `package.json` and a README that names the later phase
- [x] 1.3 Pin `zod@^3.25.76` and `zod-to-json-schema` at the root, then verify `npm ls zod` shows one Zod 3 copy and no Zod 4
- [x] 1.4 Add the placeholder `catalogId` module in `packages/catalog` and verify it exports `https://example.com/catalogs/chikmik/v1` from that one file
- [x] 1.5 Add ESLint with TypeScript and an undeclared-import rule, then verify lint fails on a deliberate undeclared import and passes after it is removed
- [x] 1.6 Add GitHub Actions for Node 22 with `npm ci`, lint, test, token build, and Storybook build, then verify the workflow file exists and local equivalents of those commands succeed
- [x] 1.7 Write the root README with setup, commands, and package map, then verify the documented install command matches `npm ci` / `npm install`

## 2. Design tokens

- [x] 2.1 Author DTCG 2025.10 primitive, semantic, and component token JSON for light and dark themes, then verify semantic tokens alias primitives and component tokens alias semantics
- [x] 2.2 Include system font stack, 4px spacing, status, severity, and at least six chart-series colors, then verify those token names exist in both themes
- [x] 2.3 Build CSS variables and TypeScript constants with Style Dictionary, then verify generated files are produced by the build and marked generated
- [x] 2.4 Emit `[data-theme="light"]` and `[data-theme="dark"]` (and `:root` light defaults), then verify a Vitest check resolves different semantic colors per theme and per surface wrapper
- [x] 2.5 Add contrast tests for body text at 4.5:1 and control boundaries at 3:1 in both themes, then verify the tests pass on the default palette
- [x] 2.6 Add a semantic override example or test, then verify changing a semantic CSS variable updates the resolved value without editing token source
- [x] 2.7 Write `packages/tokens` README with install, exports, and a working CSS import example, then verify the example paths match the published files

## 3. Storybook token reference

- [x] 3.1 Scaffold `apps/storybook` with plain CSS and the built token stylesheet, then verify Storybook starts and loads both theme stylesheets
- [x] 3.2 Add a token reference page listing name, tier, and light and dark values, then verify the page shows both themes for semantic colors, spacing, and type
- [x] 3.3 Document how to open Storybook in the root README, then verify the documented command matches the Storybook package script

## 4. Docs, rules, and git

- [x] 4.1 Add `.cursor/rules` with the project rules from the build prompt, then verify the file includes token tiers, A2UI-free elements, npm-only, and the catalog constraints
- [x] 4.2 Write `docs/decisions/` records for token tiers, theme switching, Zod pin, plain CSS, and the `catalogId` placeholder, then verify each record names the choice and the alternative rejected
- [x] 4.3 Start `docs/accessibility.md` with the contrast checks from this phase and a list of WCAG 2.2 AA criteria not yet verified, then verify both sections are present
- [x] 4.4 Initialize git, add remote `https://github.com/Deb-sharma/chikmik-design-system.git`, then verify `git remote -v` shows that URL and do not push unless asked

## 5. Phase 1 integration

- [x] 5.1 Run lint, token tests, token build, and Storybook build from a clean `npm ci`, then verify all four succeed and generated token docs are current
- [x] 5.2 Confirm phase 1 contains no Lit components, A2UI catalog generation, demo pages, or eval runner, then verify those paths are stubs or absent as designed

## Workflow follow-up

- Stop after phase 1, show the changed files and test output, and wait for approval before phase 2.
- Archive the change after review if the project wants the `design-tokens` spec copied into `openspec/specs/`.
- Push to GitHub only if asked.
