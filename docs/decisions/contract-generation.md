# Contract generation

## Choice

Each component has one Zod contract. Generators emit TypeScript types, Storybook docs and stories, and core catalog entries from that contract. CI fails when generated files are stale.

## Alternative rejected

Hand-written catalog JSON and Storybook pages. Those copies drift from the contract, and a model would then read a different source of truth than the docs.
