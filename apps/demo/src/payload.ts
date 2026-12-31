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

export function readSurface(payload: Recording): {
  dataModel: Record<string, unknown>;
  components: CatalogComponent[];
} {
  const create = payload.find((message) => "createSurface" in message)?.createSurface as {
    dataModel?: Record<string, unknown>;
  };
  const update = payload.find((message) => "updateComponents" in message)?.updateComponents as {
    components: CatalogComponent[];
  };
  return {
    dataModel: create?.dataModel ?? {},
    components: update?.components ?? [],
  };
}
