import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(root, "../..");

const { componentContractSchema, contracts } = await import(
  pathToFileURL(path.join(root, "dist/index.js")).href
);

for (const contract of contracts) {
  componentContractSchema.parse(contract);
  for (const example of contract.examples) {
    for (const prop of contract.props) {
      if (prop.required && example.props[prop.name] === undefined) {
        throw new Error(`${contract.name} example "${example.title}" is missing ${prop.name}`);
      }
    }
  }
}

const publicFiles = [
  path.join(repo, "packages/contracts/src/index.ts"),
  path.join(repo, "packages/elements/src/index.ts"),
  path.join(repo, "packages/catalog/src/index.ts"),
];

for (const file of publicFiles) {
  const source = await readFile(file, "utf8");
  if (!source.includes("export")) {
    throw new Error(`${file} has no public exports`);
  }
}

const described = [
  path.join(repo, "packages/elements/src/chikmik-select.ts"),
  path.join(repo, "packages/elements/src/chikmik-text-field.ts"),
  path.join(repo, "packages/elements/src/chikmik-date-range.ts"),
  path.join(repo, "packages/elements/src/chikmik-forecast-chart.ts"),
  path.join(repo, "packages/elements/src/chikmik-row.ts"),
  path.join(repo, "packages/elements/src/chikmik-column.ts"),
  path.join(repo, "packages/elements/src/chikmik-card.ts"),
  path.join(repo, "packages/elements/src/chikmik-text.ts"),
  path.join(repo, "packages/elements/src/chikmik-button.ts"),
  path.join(repo, "packages/elements/src/chikmik-data-table.ts"),
  path.join(repo, "packages/elements/src/chikmik-kpi-tile.ts"),
  path.join(repo, "packages/elements/src/chikmik-alert.ts"),
  path.join(repo, "packages/elements/src/chikmik-checkbox.ts"),
  path.join(repo, "packages/elements/src/chikmik-radio-group.ts"),
  path.join(repo, "packages/elements/src/chikmik-tabs.ts"),
  path.join(repo, "packages/elements/src/chikmik-modal.ts"),
  path.join(repo, "packages/elements/src/chikmik-form.ts"),
  path.join(repo, "packages/elements/src/chikmik-icon.ts"),
  path.join(repo, "packages/elements/src/chikmik-bar-chart.ts"),
  path.join(repo, "packages/elements/src/chikmik-donut-chart.ts"),
  path.join(repo, "packages/catalog/src/render.ts"),
  path.join(repo, "packages/catalog/src/validator.ts"),
  path.join(repo, "packages/catalog/src/catalog-id.ts"),
];

for (const file of described) {
  const source = await readFile(file, "utf8");
  if (!source.includes("/**")) {
    throw new Error(`${file} is missing a public description`);
  }
}

console.log("Contracts, examples, and public descriptions are valid");
