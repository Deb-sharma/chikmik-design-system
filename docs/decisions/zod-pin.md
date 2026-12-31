# Zod pin

## Choice

Pin one copy of `zod@^4.6.7` and import from `"zod"`. Generate JSON Schema with Zod `toJSONSchema`. This is the first patched release for GHSA-mrhx-c7xc-m3w5. npm overrides keep a single Zod copy even though the current A2UI packages still declare Zod 3.

## Alternative rejected

Stay on `zod@^3.25.76`. Zod 3 has no patched release for that advisory, and `npm audit` keeps reporting four high findings through Zod and the A2UI packages that depend on it.
