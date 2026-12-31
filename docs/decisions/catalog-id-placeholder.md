# Catalog id placeholder

## Choice

Use `https://example.com/catalogs/chikmik/v1` as the placeholder `catalogId`, defined only in `packages/catalog/src/catalog-id.ts`. Replace it before the first release or the first saved report.

The production id is now `https://chikmik.com/catalogs/core/v1`. See `docs/decisions/catalog-id.md`.

## Alternative rejected

Inventing a production catalog URL now, or scattering the placeholder across packages. A single module keeps the later replacement to one edit.
