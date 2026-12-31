import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(root, "../..");

async function generatedFiles() {
  const storybook = path.join(repo, "apps/storybook/src/generated");
  const names = await readdir(storybook);
  return [
    path.join(root, "src/generated/types.ts"),
    ...names.map((name) => path.join(storybook, name)),
    path.join(repo, "packages/catalog/generated/core.catalog.json"),
    path.join(repo, "packages/catalog/src/generated/core.catalog.json"),
  ];
}

const files = await generatedFiles();
const before = await Promise.all(files.map((file) => readFile(file, "utf8")));
const result = spawnSync("node", [path.join(root, "scripts/generate.mjs")], { stdio: "inherit" });
if (result.status !== 0) process.exit(result.status ?? 1);
const after = await Promise.all(files.map((file) => readFile(file, "utf8")));
const stale = files.filter((file, index) => before[index] !== after[index]);
if (stale.length) {
  console.error("Generated files are stale:");
  for (const file of stale) console.error(`- ${file}`);
  process.exit(1);
}
console.log("Generated files are current");
