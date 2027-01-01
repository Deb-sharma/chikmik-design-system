# Production catalog id

## Choice

Use `https://chikmik.com/catalogs/core/v1` as the production `catalogId`, defined only in `packages/catalog/src/catalog-id.ts`. Catalog v1 is independent of the npm package version. `0.1.0` packages still publish catalog v1.

## Alternative rejected

Keeping the `https://example.com/catalogs/chikmik/v1` placeholder for the first release, or tying the catalog URL to the npm version.
