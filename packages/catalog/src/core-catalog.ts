import catalog from "./generated/core.catalog.json" with { type: "json" };
import { CATALOG_ID } from "./catalog-id.js";

export const coreCatalog = {
  ...catalog,
  catalogId: CATALOG_ID,
};
