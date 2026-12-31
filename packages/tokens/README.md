# @chikmik/tokens

DTCG 2025.10 design tokens for Chikmik. The package publishes CSS custom properties and TypeScript constants for light and dark themes.

## Install

```bash
npm install @chikmik/tokens
```

From this monorepo:

```bash
npm install
npm run build:tokens
```

## Exports

| Export | File |
| --- | --- |
| `@chikmik/tokens` | TypeScript token names and resolved values |
| `@chikmik/tokens/css` | `dist/css/tokens.css` |
| `@chikmik/tokens/css/tokens.css` | `dist/css/tokens.css` |

## CSS example

```css
@import "@chikmik/tokens/css";

body {
  background: var(--chikmik-color-bg-canvas);
  color: var(--chikmik-color-text-primary);
  font-family: var(--chikmik-font-family-body);
}
```

Set `data-theme="light"` or `data-theme="dark"` on `document.documentElement` or on a surface wrapper. Override semantic variables such as `--chikmik-color-bg-canvas` on a host wrapper. Do not restyle components by editing primitive tokens.

## Tiers

- Primitive tokens hold the raw palette, spacing, and type.
- Semantic tokens alias primitives. Hosts override this tier.
- Component tokens alias semantic tokens.

Generated files under `dist/` and `src/generated/` come from `tokens/*.json`. Do not edit them by hand.
