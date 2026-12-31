import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

type CatalogFile = {
  components: Record<string, { description?: string }>;
};

export function loadCoreCatalog(): CatalogFile {
  const validatorUrl = import.meta.resolve("@chikmik/catalog/validator");
  const catalogUrl = new URL("../generated/core.catalog.json", validatorUrl);
  return JSON.parse(readFileSync(fileURLToPath(catalogUrl), "utf8")) as CatalogFile;
}

export function coreComponentNames(): string[] {
  return Object.keys(loadCoreCatalog().components).filter(
    (name) => name !== "ComponentId" && name !== "DynamicValue",
  );
}
