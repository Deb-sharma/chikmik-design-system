# Changesets

This folder holds pending version notes for the published Chikmik libraries.

1. After a user-facing change, run `npx changeset` and commit the generated markdown file.
2. On `main`, run `npx changeset version` and `npm install` to bump versions and internal ranges.
3. Build the libraries, then run `npx changeset publish`.

`@chikmik/storybook`, `@chikmik/demo`, and `@chikmik/evals` stay private and are ignored.
