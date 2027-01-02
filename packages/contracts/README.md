# @chikmik/contracts

Machine-readable contracts for the Chikmik core components, including TextField, KpiTile, Alert, Checkbox, RadioGroup, Tabs, Modal, Form, Icon, BarChart, and DonutChart. Each published component has one Zod contract. Generators emit TypeScript types, Storybook docs and stories, and the core A2UI catalog.

## Install

```bash
npm install @chikmik/contracts
```

From this monorepo:

```bash
npm install
npm run generate -w @chikmik/contracts
```

## Exports

| Export | What it is |
| --- | --- |
| `@chikmik/contracts` | Contract schema, published contracts, and generated prop types |

## Generate

```bash
npm run generate -w @chikmik/contracts
npm run check -w @chikmik/contracts
```

`generate` rebuilds:

- `packages/contracts/src/generated/types.ts`
- `apps/storybook/src/generated/*.docs.ts`
- `apps/storybook/src/generated/*.stories.ts`
- `packages/catalog/generated/core.catalog.json`

Do not edit those files by hand. `check` fails when generated output is stale.

## Example

```ts
import { selectContract, componentContractSchema } from "@chikmik/contracts";

componentContractSchema.parse(selectContract);
console.log(selectContract.description.use);
```
