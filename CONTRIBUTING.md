# Contribute

Chikmik is an open source design system. Issues and pull requests on [GitHub](https://github.com/Deb-sharma/chikmik-design-system) are the way in. Land work on `main` through a pull request with green CI.

## First contribution loop

1. Fork and clone the repository.
2. Run `npm install`, then `npm run storybook` and `npm run demo`.
3. Make the change in source files. Contracts and token JSON are the source of truth.
4. Run `npm run generate` after a contract change, and `npm run build:tokens` after a token change.
5. Run `npm run lint`, `npm run check:generated`, `npm test`, and `npm run typecheck`.
6. Open a pull request against `main`.

## Add a component

Follow [`docs/add-a-component.md`](docs/add-a-component.md). Write use and avoid text for a model with [`docs/contract-descriptions.md`](docs/contract-descriptions.md).

## Project rules that reviews check

- Components use semantic and component tokens. Light and dark themes both work.
- Each component has one contract. Catalog, types, and docs are generated from it.
- Elements stay independent of A2UI. Adapters live in `packages/catalog`.
- Elements receive data through properties.
- Data renders as text.
- Data components handle `loading`, `empty`, and `error`.
- Events are typed `CustomEvent`s with `bubbles` and `composed`.
- Inputs are form-associated and work with the keyboard.
- Canvas charts redraw on theme change and resize, and offer a table view.
- Catalog component ids contain no hyphens.
- `@chikmik/catalog/validator` imports no browser code.
- Each package declares every dependency it imports.
- Local package dependencies use explicit version ranges.
- `zod` stays on `^4.6.7` and is imported from `"zod"`.

## Version a user-facing change

```bash
npx changeset
```

Commit the generated markdown file with the change. The four library packages version together.

## License

By contributing, you agree that your contributions are licensed under the MIT License in [`LICENSE`](LICENSE).
