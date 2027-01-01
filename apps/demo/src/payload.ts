import { CATALOG_ID } from "@chikmik/catalog/catalog-id";
import type { CatalogComponent } from "@chikmik/catalog";

export type Recording = Array<Record<string, unknown>>;

export function recording(
  surfaceId: string,
  dataModel: Record<string, unknown>,
  components: CatalogComponent[],
): Recording {
  return [
    {
      version: "1.0",
      createSurface: {
        surfaceId,
        catalogId: CATALOG_ID,
        dataModel,
      },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId,
        components,
      },
    },
  ];
}
