# Add a component

1. Write one contract in `packages/contracts/src/contracts/`. Include name, tag, use and avoid guidance, props, events, tokens, states, and examples.
2. Export the contract from `packages/contracts/src/index.ts` and add it to the `contracts` array.
3. Run `npm run generate -w @chikmik/contracts`. Do not edit generated types, Storybook files, or catalog JSON by hand.
4. Implement the Lit element in `packages/elements`. Keep it A2UI-free. Use semantic and component tokens only.
5. Add an adapter in `packages/catalog` that maps catalog props onto the element and forwards events.
6. Add keyboard tests, an axe check, light and dark snapshots, a catalog adapter test, and Storybook coverage for every state.
7. Run `npm run check -w @chikmik/contracts`, `npm test`, and `npm run build:storybook`.
