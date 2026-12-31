# Run evals

Catalog evals score whether a model can compose a valid Chikmik screen on the first try.

1. Install with `npm install`.
2. Set `CHIKMIK_EVAL_API_KEY` to a model provider key. Optional: `CHIKMIK_EVAL_BASE_URL` and `CHIKMIK_EVAL_MODEL`.
3. Run `npm run evals`.

The runner loads YAML prompts from `evals/prompts/`. Each prompt declares `must_include`, `must_bind`, and `must_not_include`. A first response is valid when `@chikmik/catalog/validator` accepts it. It passes when it is valid and meets those three checks.

The report includes first-try validity and pass rate. The API key is never written to the report.

If `CHIKMIK_EVAL_API_KEY` is unset, `npm run evals` prints `Skipping evals: CHIKMIK_EVAL_API_KEY is not set.` and exits 0. CI uses that skip path.

Unit tests score fixture responses with a fake provider and do not need a key.
